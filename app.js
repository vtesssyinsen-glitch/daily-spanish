/**
 * DiarioEspañol - Core Application Logic
 * Implements Web Speech Synthesis, Speech Recognition, and Dialogue State Machine.
 */

class DiarioEspanolApp {
  constructor() {
    // Application State
    this.currentScenario = null;
    this.currentStep = 0;
    this.selectedOption = null;
    this.averageScore = 0;
    this.scores = [];
    
    // TTS Settings
    this.voices = [];
    this.selectedVoiceName = localStorage.getItem('es_voice_name') || '';
    this.speechRate = parseFloat(localStorage.getItem('es_speech_rate')) || 0.9;
    this.autoTtsEnabled = localStorage.getItem('es_auto_tts') !== 'false';

    // Speech Recognition
    this.recognition = null;
    this.isListening = false;
    this.recognitionTimeout = null;

    // Cache DOM Elements
    this.initDOMElements();
    
    // Initialize Web Speech APIs
    this.initSpeechSynthesis();
    this.initSpeechRecognition();

    // Bind Event Listeners
    this.bindEvents();

    // Load initial scenario (Daily)
    this.loadDailyScenario();
  }

  initDOMElements() {
    this.dom = {
      // Header controls
      btnShowScenarios: document.getElementById('btn-show-scenarios'),
      settingsTrigger: document.getElementById('settings-trigger'),
      settingsDropdown: document.getElementById('settings-dropdown'),
      selectVoice: document.getElementById('select-voice'),
      rangeRate: document.getElementById('range-rate'),
      rateValue: document.getElementById('rate-value'),
      toggleAutoTts: document.getElementById('toggle-auto-tts'),
      
      // Scenario Info Panel
      txtDayIndicator: document.getElementById('txt-day-indicator'),
      badgeUserRole: document.getElementById('badge-user-role'),
      badgeAiRole: document.getElementById('badge-ai-role'),
      scenarioTitle: document.getElementById('scenario-title'),
      scenarioTitleCn: document.getElementById('scenario-title-cn'),
      scenarioDesc: document.getElementById('scenario-desc'),
      vocabList: document.getElementById('vocab-list'),
      
      // Dialog Chat panel
      txtPartnerName: document.getElementById('txt-partner-name'),
      btnRestartDialog: document.getElementById('btn-restart-dialog'),
      dialogHistory: document.getElementById('dialog-history'),
      dialogProgress: document.getElementById('dialog-progress'),
      
      // Interactive Panel
      optionsContainer: document.getElementById('options-container'),
      speechControlsContainer: document.getElementById('speech-controls-container'),
      selectedTargetText: document.getElementById('selected-target-text'),
      recognitionResultBox: document.getElementById('recognition-result-box'),
      txtRecognized: document.getElementById('txt-recognized'),
      scoreBadge: document.getElementById('score-badge'),
      btnBackToOptions: document.getElementById('btn-back-to-options'),
      btnMic: document.getElementById('btn-mic'),
      txtMicStatus: document.getElementById('txt-mic-status'),
      btnSkipSpeech: document.getElementById('btn-skip-speech'),
      
      // Modal
      scenariosModal: document.getElementById('scenarios-modal'),
      modalOverlay: document.getElementById('modal-overlay'),
      btnCloseScenarios: document.getElementById('btn-close-scenarios'),
      scenariosGrid: document.getElementById('scenarios-grid')
    };
  }

  bindEvents() {
    // Modal controls
    this.dom.btnShowScenarios.addEventListener('click', () => this.openScenariosModal());
    this.dom.btnCloseScenarios.addEventListener('click', () => this.closeScenariosModal());
    this.dom.modalOverlay.addEventListener('click', () => this.closeScenariosModal());

    // Settings Dropdown Toggle
    this.dom.settingsTrigger.querySelector('.btn-icon').addEventListener('click', (e) => {
      e.stopPropagation();
      this.dom.settingsDropdown.classList.toggle('active');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
      this.dom.settingsDropdown.classList.remove('active');
    });
    this.dom.settingsDropdown.addEventListener('click', (e) => e.stopPropagation());

    // TTS Voice Change
    this.dom.selectVoice.addEventListener('change', () => {
      this.selectedVoiceName = this.dom.selectVoice.value;
      localStorage.setItem('es_voice_name', this.selectedVoiceName);
    });

    // TTS Rate Change
    this.dom.rangeRate.addEventListener('input', () => {
      this.speechRate = parseFloat(this.dom.rangeRate.value);
      this.dom.rateValue.textContent = this.speechRate.toFixed(1);
      localStorage.setItem('es_speech_rate', this.speechRate);
    });

    // TTS Auto-Play Toggle
    this.dom.toggleAutoTts.addEventListener('change', () => {
      this.autoTtsEnabled = this.dom.toggleAutoTts.checked;
      localStorage.setItem('es_auto_tts', this.autoTtsEnabled);
    });

    // Restart Dialogue
    this.dom.btnRestartDialog.addEventListener('click', () => this.restartDialogue());

    // Options Back Navigation
    this.dom.btnBackToOptions.addEventListener('click', () => this.showOptionsView());

    // Send text directly (skip speech)
    this.dom.btnSkipSpeech.addEventListener('click', () => {
      if (this.selectedOption) {
        this.submitUserResponse(this.selectedOption.text, this.selectedOption.translation, null);
      }
    });

    // Speech Mic Button
    this.dom.btnMic.addEventListener('click', () => {
      if (this.isListening) {
        this.stopSpeechRecognition();
      } else {
        this.startSpeechRecognition();
      }
    });
  }

  // ==========================================================================
  // SPEECH SYNTHESIS (TTS)
  // ==========================================================================
  initSpeechSynthesis() {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech Synthesis is not supported in this browser.');
      return;
    }

    const loadVoices = () => {
      // Find all Spanish voices (es-ES, es-MX, es-US, es-AR, etc.)
      this.voices = window.speechSynthesis.getVoices().filter(voice => 
        voice.lang.toLowerCase().startsWith('es')
      );

      // Populate voice selector dropdown
      this.dom.selectVoice.innerHTML = '';
      if (this.voices.length === 0) {
        const option = document.createElement('option');
        option.text = '无本地西语发音人 (使用系统默认)';
        option.value = '';
        this.dom.selectVoice.add(option);
      } else {
        this.voices.forEach(voice => {
          const option = document.createElement('option');
          option.text = `${voice.name} (${voice.lang})`;
          option.value = voice.name;
          if (voice.name === this.selectedVoiceName) {
            option.selected = true;
          }
          this.dom.selectVoice.add(option);
        });

        // Set default voice if none matches saved preference
        if (!this.dom.selectVoice.value && this.voices.length > 0) {
          this.dom.selectVoice.selectedIndex = 0;
          this.selectedVoiceName = this.voices[0].name;
        }
      }
    };

    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    // Initialize UI speed control values
    this.dom.rangeRate.value = this.speechRate;
    this.dom.rateValue.textContent = this.speechRate.toFixed(1);
    this.dom.toggleAutoTts.checked = this.autoTtsEnabled;
  }

  speakText(text, onEndCallback = null) {
    if (!('speechSynthesis' in window)) return;
    
    // Cancel current speaking if any
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = this.speechRate;

    // Try to find the selected voice
    if (this.selectedVoiceName) {
      const voice = this.voices.find(v => v.name === this.selectedVoiceName);
      if (voice) utterance.voice = voice;
    }

    if (onEndCallback) {
      utterance.onend = onEndCallback;
    }

    window.speechSynthesis.speak(utterance);
  }

  // ==========================================================================
  // SPEECH RECOGNITION (ASR)
  // ==========================================================================
  initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn('Speech Recognition is not supported in this browser.');
      this.dom.btnMic.disabled = true;
      this.dom.txtMicStatus.textContent = '浏览器不支持语音识别';
      return;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.lang = 'es-ES'; // Set language to Spanish
    this.recognition.interimResults = false;
    this.recognition.maxAlternatives = 1;

    // Event hooks
    this.recognition.onstart = () => {
      this.isListening = true;
      this.dom.btnMic.classList.add('listening');
      this.dom.txtMicStatus.textContent = '正在倾听... 请朗读';
      
      // Auto timeout after 6 seconds if they say nothing
      clearTimeout(this.recognitionTimeout);
      this.recognitionTimeout = setTimeout(() => {
        this.stopSpeechRecognition();
      }, 6000);
    };

    this.recognition.onerror = (e) => {
      console.error('Speech recognition error:', e.error);
      this.stopSpeechRecognition();
      if (e.error === 'not-allowed') {
        alert('请允许麦克风访问权限以进行语音输入。');
      } else {
        this.dom.txtMicStatus.textContent = '识别失败，请重试';
      }
    };

    this.recognition.onend = () => {
      this.isListening = false;
      this.dom.btnMic.classList.remove('listening');
      if (this.dom.txtMicStatus.textContent === '正在倾听... 请朗读') {
        this.dom.txtMicStatus.textContent = '停止倾听';
      }
      clearTimeout(this.recognitionTimeout);
    };

    this.recognition.onresult = (event) => {
      const resultText = event.results[0][0].transcript;
      this.handleSpeechResult(resultText);
    };
  }

  startSpeechRecognition() {
    if (!this.recognition) return;
    
    // Reset result UI
    this.dom.recognitionResultBox.style.display = 'none';
    
    try {
      this.recognition.start();
    } catch (e) {
      console.error(e);
    }
  }

  stopSpeechRecognition() {
    if (!this.recognition) return;
    try {
      this.recognition.stop();
    } catch (e) {
      console.error(e);
    }
  }

  handleSpeechResult(spokenText) {
    const targetText = this.selectedOption.text;
    const score = this.calculatePronunciationScore(targetText, spokenText);

    // Show ASR result box
    this.dom.recognitionResultBox.style.display = 'block';
    this.dom.txtRecognized.textContent = spokenText;
    this.dom.scoreBadge.textContent = `${score}%`;
    this.dom.txtMicStatus.textContent = '识别成功！';

    // Color code the score badge
    if (score >= 80) {
      this.dom.scoreBadge.style.background = 'var(--success-glow)';
    } else if (score >= 50) {
      this.dom.scoreBadge.style.background = 'var(--primary-glow)';
    } else {
      this.dom.scoreBadge.style.background = '#e63946';
    }

    // Auto proceed after 1.5 seconds
    setTimeout(() => {
      this.submitUserResponse(targetText, this.selectedOption.translation, score);
    }, 1800);
  }

  /**
   * Helper algorithm to calculate string similarity score
   * Normalised Levenshtein Distance
   */
  calculatePronunciationScore(s1, s2) {
    // Normalise strings (lowercase, remove punctuation, strip trailing spaces)
    const cleanStr = (s) => s.toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?¡¿]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    const target = cleanStr(s1);
    const spoken = cleanStr(s2);

    if (target === spoken) return 100;
    if (!target || !spoken) return 0;

    // Compute Levenshtein distance
    const track = Array(spoken.length + 1).fill(null).map(() =>
      Array(target.length + 1).fill(null)
    );

    for (let i = 0; i <= target.length; i += 1) {
      track[0][i] = i;
    }
    for (let j = 0; j <= spoken.length; j += 1) {
      track[j][0] = j;
    }

    for (let j = 1; j <= spoken.length; j += 1) {
      for (let i = 1; i <= target.length; i += 1) {
        const indicator = target[i - 1] === spoken[j - 1] ? 0 : 1;
        track[j][i] = Math.min(
          track[j - 1][i] + 1, // deletion
          track[j][i - 1] + 1, // insertion
          track[j - 1][i - 1] + indicator // substitution
        );
      }
    }

    const distance = track[spoken.length][target.length];
    const maxLength = Math.max(target.length, spoken.length);
    
    // Normalize to 0-100%
    const similarity = 1 - (distance / maxLength);
    return Math.max(0, Math.round(similarity * 100));
  }

  // ==========================================================================
  // DIALOGUE FLOW CONTROLLER
  // ==========================================================================
  
  loadDailyScenario() {
    // Fetch today's scenario based on the day of the week
    const today = new Date().getDay(); // 0 (Sun) - 6 (Sat)
    const dailyScenario = window.SCENARIOS.find(s => s.day === today) || window.SCENARIOS[0];
    
    this.loadScenario(dailyScenario);
  }

  loadScenario(scenario) {
    this.currentScenario = scenario;
    
    // Update Scenario metadata
    this.dom.txtDayIndicator.textContent = this.getDayName(scenario.day) + " 情境推荐";
    this.dom.scenarioTitle.textContent = scenario.title;
    this.dom.scenarioTitleCn.textContent = scenario.titleCn;
    this.dom.scenarioDesc.textContent = scenario.descriptionCn;
    
    this.dom.badgeUserRole.textContent = scenario.userRole;
    this.dom.badgeAiRole.textContent = scenario.aiRole;
    this.dom.txtPartnerName.textContent = scenario.aiRole.split(' ')[0]; // E.g. "Camarero"
    
    // Build Vocabulary list
    this.renderVocabulary(scenario.vocabulary);

    // Reset dialogue states
    this.restartDialogue();
  }

  renderVocabulary(vocabArray) {
    this.dom.vocabList.innerHTML = '';
    vocabArray.forEach(item => {
      const div = document.createElement('div');
      div.className = 'vocab-item';
      div.innerHTML = `
        <div class="vocab-details">
          <div class="vocab-es">${item.spanish}</div>
          <div class="vocab-pronounce">[ ${item.pronunciation} ]</div>
          <div class="vocab-cn">${item.translation}</div>
        </div>
        <button class="btn-speak-word" title="播放发音">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
        </button>
      `;

      // Speak vocab on click
      div.querySelector('.btn-speak-word').addEventListener('click', (e) => {
        e.stopPropagation();
        this.speakText(item.spanish);
      });

      this.dom.vocabList.appendChild(div);
    });
  }

  restartDialogue() {
    this.currentStep = 0;
    this.scores = [];
    this.dom.dialogHistory.innerHTML = '';
    this.dom.dialogProgress.style.style = 'width: 0%';
    this.dom.recognitionResultBox.style.display = 'none';
    
    this.runDialogueStep(0);
  }

  runDialogueStep(stepIndex) {
    this.currentStep = stepIndex;
    const totalSteps = this.currentScenario.dialogue.length;
    
    // Update progress bar
    const progressPercent = (stepIndex / totalSteps) * 100;
    this.dom.dialogProgress.style.width = `${progressPercent}%`;

    // Check if dialogue is complete
    if (stepIndex >= totalSteps) {
      this.finishDialogue();
      return;
    }

    const stepData = this.currentScenario.dialogue[stepIndex];
    
    // Add AI chat bubble
    this.addChatBubble('ai', stepData.ai, stepData.aiCn);

    // Auto Play AI speech
    if (this.autoTtsEnabled) {
      setTimeout(() => {
        this.speakText(stepData.ai);
      }, 500);
    }

    // Populate user option buttons
    this.renderUserOptions(stepData.options);
  }

  addChatBubble(sender, esText, cnText, score = null) {
    const bubbleWrapper = document.createElement('div');
    bubbleWrapper.className = `msg-wrapper ${sender}`;
    
    let scoreHtml = '';
    if (score !== null) {
      scoreHtml = `<span class="score-tag">(🗣️ 发音: ${score}%)</span>`;
    }

    const isAi = sender === 'ai';
    
    bubbleWrapper.innerHTML = `
      <div class="msg-bubble">
        <div class="msg-es-text">
          <span>${esText}</span>
          ${isAi ? `
            <button class="btn-speech-play" title="点击朗读">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
            </button>
          ` : ''}
        </div>
        <div class="msg-cn-text">${cnText}</div>
      </div>
      <div class="msg-meta">
        <span>${isAi ? this.currentScenario.aiRole.split(' ')[0] : this.currentScenario.userRole.split(' ')[0]}</span>
        ${scoreHtml}
      </div>
    `;

    // Click bubble to speak
    if (isAi) {
      bubbleWrapper.querySelector('.btn-speech-play').addEventListener('click', () => {
        this.speakText(esText);
      });
    }

    this.dom.dialogHistory.appendChild(bubbleWrapper);
    this.scrollToBottom();
  }

  renderUserOptions(options) {
    this.dom.optionsContainer.innerHTML = '';
    this.dom.optionsContainer.style.display = 'flex';
    this.dom.speechControlsContainer.style.display = 'none';

    options.forEach(opt => {
      const button = document.createElement('button');
      button.className = 'option-btn';
      button.innerHTML = `
        <div class="option-btn-content">
          <div class="option-es">${opt.text}</div>
          <div class="option-cn">${opt.translation}</div>
        </div>
        <div class="option-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path></svg>
        </div>
      `;

      // Option selected -> Trigger Speech Input View
      button.addEventListener('click', () => {
        this.selectUserOption(opt);
      });

      this.dom.optionsContainer.appendChild(button);
    });
  }

  selectUserOption(option) {
    this.selectedOption = option;
    
    // Configure Speech Practice Panel
    this.dom.selectedTargetText.textContent = option.text;
    this.dom.recognitionResultBox.style.display = 'none';
    this.dom.txtMicStatus.textContent = '点按说话';

    // Toggle views
    this.dom.optionsContainer.style.display = 'none';
    this.dom.speechControlsContainer.style.display = 'flex';
  }

  showOptionsView() {
    this.stopSpeechRecognition();
    this.dom.optionsContainer.style.display = 'flex';
    this.dom.speechControlsContainer.style.display = 'none';
  }

  submitUserResponse(esText, cnText, score = null) {
    this.stopSpeechRecognition();

    if (score !== null) {
      this.scores.push(score);
    }

    // Add user bubble
    this.addChatBubble('user', esText, cnText, score);

    // Swap panel back to options loader
    this.dom.optionsContainer.innerHTML = '';
    this.dom.optionsContainer.style.display = 'flex';
    this.dom.speechControlsContainer.style.display = 'none';

    // Trigger AI response with typing delay
    setTimeout(() => {
      this.runDialogueStep(this.currentStep + 1);
    }, 1500);
  }

  finishDialogue() {
    // Show total completion card
    this.dom.dialogProgress.style.width = `100%`;

    const average = this.scores.length > 0 
      ? Math.round(this.scores.reduce((a,b)=>a+b, 0) / this.scores.length)
      : null;

    const div = document.createElement('div');
    div.className = 'msg-wrapper ai';
    
    let summaryHtml = '';
    if (average !== null) {
      summaryHtml = `
        <div class="msg-cn-text" style="margin-top: 0.5rem; font-weight: 700; color: #00f5d4;">
          🎉 对话练习完成！平均发音准确度为 ${average}%。
        </div>
      `;
    } else {
      summaryHtml = `
        <div class="msg-cn-text" style="margin-top: 0.5rem; font-weight: 700; color: #00f5d4;">
          🎉 对话练习已顺利完成！
        </div>
      `;
    }

    div.innerHTML = `
      <div class="msg-bubble" style="border-color: rgba(0, 245, 212, 0.4); background: rgba(0, 245, 212, 0.05);">
        <div class="msg-es-text">¡Buen trabajo! Has completado el diálogo con éxito.</div>
        <div class="msg-cn-text">太棒了！你已成功完成了这一情境的对话练习。</div>
        ${summaryHtml}
      </div>
      <div class="msg-meta">系统助手</div>
    `;

    this.dom.dialogHistory.appendChild(div);
    this.scrollToBottom();

    // Disable response buttons
    this.dom.optionsContainer.innerHTML = `
      <button class="btn btn-secondary" onclick="app.restartDialogue()" style="width: 100%; border-radius: var(--border-radius-md); padding: 1rem;">
        🔄 重新开始此情境对话
      </button>
    `;
  }

  // ==========================================================================
  // SCENARIO SELECTOR DRAWER (MODAL)
  // ==========================================================================
  
  openScenariosModal() {
    this.dom.scenariosGrid.innerHTML = '';
    
    window.SCENARIOS.forEach(scenario => {
      const isActive = this.currentScenario.id === scenario.id;
      const card = document.createElement('div');
      card.className = `scenario-select-card ${isActive ? 'active' : ''}`;
      card.innerHTML = `
        <div class="card-tag">${this.getDayName(scenario.day)}</div>
        <h4>${scenario.title}</h4>
        <h5>${scenario.titleCn}</h5>
        <p>${scenario.descriptionCn}</p>
      `;

      card.addEventListener('click', () => {
        this.loadScenario(scenario);
        this.closeScenariosModal();
      });

      this.dom.scenariosGrid.appendChild(card);
    });

    this.dom.scenariosModal.classList.add('active');
  }

  closeScenariosModal() {
    this.dom.scenariosModal.classList.remove('active');
  }

  // ==========================================================================
  // UTILITIES
  // ==========================================================================
  getDayName(dayIndex) {
    const days = ["星期天", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
    return days[dayIndex] || "";
  }

  scrollToBottom() {
    this.dom.dialogHistory.scrollTop = this.dom.dialogHistory.scrollHeight;
  }
}

// Instantiate App
document.addEventListener('DOMContentLoaded', () => {
  window.app = new DiarioEspanolApp();
});
