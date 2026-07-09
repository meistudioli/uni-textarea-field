import { _wcl } from 'https://unpkg.com/uni-input-field/mjs/common-lib.js';
import { _wccss } from 'https://unpkg.com/uni-input-field/mjs/common-css.js';
import {
  colorPalette as _uniColorPalette
} from 'https://unpkg.com/uni-input-field/mjs/uni-css.js';

const defaults = {
  subject: '',
  message: '',
  stat: '', // valid, invalid
  appearance: 'filled', // filled, outlined
  size: 'medium' // large, medium, small
};

const booleanAttrs = [];
const objectAttrs = [];
const custumEvents = {};

const template = document.createElement('template');
template.innerHTML = `
<style>
${_wccss}
${_uniColorPalette}

:host{position:relative;display:block;}

/* force hide counter */
:host([data-hide-counter]) {
  .main .main__info__counter {
    --counter-display: none;
  }
}

:host([hidden]) {
  display: none;
}

/* state */
:host([stat=valid]) {
  .main {
    --border-color: var(--border-color-valid);
    --message-color: var(--message-color-valid);
  }
}

:host([stat=invalid]) {
  .main {
    --text-color: var(--text-color-invalid);
    --border-color: var(--border-color-invalid);
    --message-color: var(--message-color-invalid);
  }
}

/* appearance */
:host([appearance=outlined]) {
  .main {
    --border-color: var(--border-color-outline);
    --background-color: transparent;
  }
}

/* size */
:host([size=large]) {
  .main {
    --border-radius: var(--large-border-radius);
    --padding: var(--large-padding);
  }
}

:host([size=medium]) {
  .main {
    --border-radius: var(--medium-border-radius);
    --padding: var(--medium-padding);
  }
}

:host([size=small]) {
  .main {
    --border-radius: var(--small-border-radius);
    --padding: var(--small-padding);
  }
}

:host {
  @container style(--show-required-sign: 'true') {
    .main {
      --required-sign-display: inline;
    }
  }

  @container style(--show-counter: 'true') {
    .main {
      --counter-display: block;
    }
  }

  @container style(--interactivity: inert) {
    .main {
      --text-color: var(--text-color-disabled);
    }

    slot[name="textarea"] {
      interactivity: inert;
    }
  }
}

.main {
  --border-color-normal: var(--uni-textarea-field-border-color-normal, transparent);
  --border-color-readonly: var(--uni-textarea-field-border-color-readonly, var(--ct_input-general_main_stroke_default));
  --border-color-disabled: var(--uni-textarea-field-border-color-disabled, var(--ct_input-general_dim_container_default));
  --border-color-valid: var(--uni-textarea-field-border-color-valid, var(--ct_text_success_general));
  --border-color-invalid: var(--uni-textarea-field-border-color-invalid, var(--ct_text_danger_general));
  --border-color-outline: var(--uni-textarea-field-border-color-outline, var(--ct_input-general_main_stroke_default));
  --border-color: var(--border-color-normal);

  --background-color-normal: var(--uni-textarea-field-background-color-normal, var(--ct_input-general_dim_container_default));
  --background-color-readonly: var(--uni-textarea-field-background-color-readonly, var(--ct_input-general_dim_container_default));
  --background-color-disabled: var(--uni-textarea-field-background-color-disabled, var(--ct_input-general_dim_container_default));
  --background-color: var(--background-color-normal);

  --placeholder-color-normal: var(--uni-textarea-field-placeholder-color-normal, var(--ct_text_main_subtlest));
  --placeholder-color-readonly: var(--uni-textarea-field-placeholder-color-readonly, var(--ct_text_main_subtlest));
  --placeholder-color-disabled: var(--uni-textarea-field-placeholder-color-disabled, var(--ct_text_main_subtlest));
  --placeholder-color: var(--placeholder-color-normal);

  --text-color-normal: var(--uni-textarea-field-text-color-normal, var(--ct_text_main_general));
  --text-color-readonly: var(--uni-textarea-field-text-color-readonly, var(--ct_text_main_general));
  --text-color-disabled: var(--uni-textarea-field-text-color-disabled, var(--ct_text_main_pale));
  --text-color-invalid: var(--uni-textarea-field-text-color-invalid, var(--ct_text_danger_general));
  --text-color: var(--text-color-normal);

  --message-color-normal: var(--uni-textarea-field-message-color-normal, var(--ct_text_main_subtle));
  --message-color-valid: var(--uni-textarea-field-message-color-valid, var(--ct_text_success_general));
  --message-color-invalid: var(--uni-textarea-field-message-color-invalid, var(--ct_text_danger_general));
  --message-color: var(--message-color-normal);

  --subject-color: var(--uni-textarea-field-subject-color, var(--ct_text_main_subtle));
  --counter-color: var(--uni-textarea-field-counter-color, var(--ct_text_main_subtle));
  --caret-color: var(--uni-textarea-field-caret-color, var(--ct_input-caret_main_general));

  --required-sign-display: none;
  --min-block-size: var(--uni-textarea-field-min-block-size, 100px);

  /* size */
  --large-border-radius: 24px;
  --large-padding: 16px 12px 16px 16px;
  --medium-border-radius: 24px;
  --medium-padding: 8px 12px;
  --small-border-radius: 24px;
  --small-padding: 6.4px 4px 6.4px 12px;
  
  --border-radius: var(--medium-border-radius);
  --padding: var(--medium-padding);

  --counter-display: none;

  inline-size: 100%;

  .main__subject {
    padding-block-end: 4px;
    display: flex;
    align-items: center;
    gap: 4px;

    &:has(.main__subject__span:empty) {
      display: none;
    }

    .main__subject__span {
      font-size: 12px;
      color: var(--subject-color);
      line-height: 1.667;

      &::after {
        content: '*';
        color: var(--ct_icon_moderate_strong);
        margin-inline-start: 4px;
        display: var(--required-sign-display);
      }
    }

    em {
      inline-size: 15px;
      block-size: 15px;
      clip-path: path('M7.1,0C3.2,0,0,3.2,0,7.1s3.2,7.1,7.1,7.1,7.1-3.2,7.1-7.1S11.1,0,7.1,0ZM7.1,12.7c-3.1,0-5.6-2.5-5.6-5.5S4.1,1.6,7.1,1.6s5.5,2.5,5.5,5.6-2.5,5.5-5.5,5.5h0ZM7.9,6.3h-1.6v4.7h1.6v-4.7ZM7.9,3.6h-1.6v1.5h1.6v-1.5Z');
      background-color: var(--subject-color);
      display: block;
    }
  }

  .main__info {
    --justify-content: space-between;

    padding: 4px 8px;
    box-sizing: border-box;
    display: flex;
    gap: 16px;
    justify-content: var(--justify-content);
    align-items: center;

    &:has(.main__info__message:empty) {
      --justify-content: flex-end;
    }

    .main__info__message {
      font-size: 11px;
      color: var(--message-color);
      line-height: 1.3;

      &:empty {
        display: none;
      }
    }

    .main__info__counter {
      flex-shrink: 0;
      font-size: 12px;
      color: var(--counter-color);
      display: var(--counter-display);
      
      &::after {
        content: ' / ' attr(data-maxlength);
      }
    }
  }

  slot[name=textarea] {
    inline-size: 100%;
    display: block;
  }

  /* textarea */
  ::slotted(textarea) {
    outline: 0 none;
    resize: none;
    appearance: none;
    box-shadow: none;

    display: block;

    font-size: 16px;
    line-height: 1.4;
    color: var(--text-color);
    inline-size: 100% !important;
    box-sizing: border-box;
    text-overflow: ellipsis;
    border: 1px solid var(--border-color);
    background-color: var(--background-color);
    caret-color: var(--caret-color);

    min-block-size: var(--min-block-size);
    field-sizing: content;
    border-radius: var(--border-radius);
    padding: var(--padding) !important;

    &::placeholder {
      color: var(--placeholder-color);
    }
  }

  ::slotted(textarea[readonly]) {
    --background-color: transparent;
    --border-color: var(--border-color-readonly);
  }

  ::slotted(textarea:is([disabled],[inert])) {
    --text-color: var(--text-color-disabled);
  }
}
</style>

<div class="main" ontouchstart="" tabindex="0">
  <p class="main__subject">
    <em part="icon-subject"></em>
    <span class="main__subject__span"></span>
  </p>
  <slot name="textarea"></slot>
  <div class="main__info">
    <p class="main__info__message"></p>
    <p class="main__info__counter" data-maxlength="?">0</p>
  </div>
</div>
`;

/* style injection */
const styleInjection = `
uni-textarea-field {
  --show-required-sign: 'false';
  --show-counter: 'false';

  &:has(textarea[required]) {
    --show-required-sign: 'true';
  }

  &:not([data-hide-counter]):has(textarea[maxlength]) {
    --show-counter: 'true';
  }
}

[inert] uni-textarea-field {
  --interactivity: inert;
}
`;

const INJECT_KEY = Symbol.for('uni.textarea.field.ui.injected');
const uiInit = () => {
  if (window[INJECT_KEY]) {
    return;
  }

  const sheet = new CSSStyleSheet();
  sheet.replaceSync(styleInjection);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];

  window[INJECT_KEY] = true;
};
uiInit();

export class UniTextareaField extends HTMLElement {
  #data;
  #nodes;
  #config;

  constructor(config) {
    super();

    // template
    this.attachShadow({ mode: 'open', delegatesFocus: true });
    this.shadowRoot.appendChild(template.content.cloneNode(true));

    // data
    this.#data = {
      controller: '',
      elementController: ''
    };

    // nodes
    this.#nodes = {
      styleSheet: this.shadowRoot.querySelector('style'),
      textarea: this.querySelector('[slot=textarea]'),
      subject: this.shadowRoot.querySelector('.main__subject__span'),
      message: this.shadowRoot.querySelector('.main__info__message'),
      counter: this.shadowRoot.querySelector('.main__info__counter'),
      slot: this.shadowRoot.querySelector('slot[name=textarea]'),
    };

    // config
    this.#config = {
      ...defaults,
      ...config // new UniTextareaField(config)
    };

    // evts
    this._onInput = this._onInput.bind(this);
    this._onKeydown = this._onKeydown.bind(this);
    this._onSlotchange = this._onSlotchange.bind(this);
  }

  async connectedCallback() {
    const { config, error } = await _wcl.getWCConfig(this);
    const { slot } = this.#nodes;

    if (error) {
      console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${error}`);
      this.remove();
      return;
    } else {
      this.#config = {
        ...this.#config,
        ...config
      };
    }

    // upgradeProperty
    Object.keys(defaults).forEach((key) => this.#upgradeProperty(key));

    // evts
    this.#data.controller = new AbortController();
    const signal = this.#data.controller.signal;
    slot.addEventListener('slotchange', this._onSlotchange, { signal });
    
    this.#setupEventListeners();
  }

  disconnectedCallback() {
    this.#data.controller.abort?.();
    this.#data.elementController.abort?.();
  }

  #format(attrName, oldValue, newValue) {
    const hasValue = newValue !== null;

    if (!hasValue) {
      if (booleanAttrs.includes(attrName)) {
        this.#config[attrName] = false;
      } else {
        this.#config[attrName] = defaults[attrName];
      }
    } else {
      switch (attrName) {
        case 'subject':
        case 'message': {
          this.#config[attrName] = newValue;
          break;
        }

        case 'stat': {
          this.#config[attrName] = ['', 'valid', 'invalid'].includes(newValue) ? newValue : defaults.state;
          break;
        }

        case 'appearance': {
          this.#config[attrName] = ['filled', 'outlined'].includes(newValue) ? newValue : defaults.appearance;
          break;
        }

        case 'size': {
          this.#config[attrName] = ['large', 'medium', 'small'].includes(newValue) ? newValue : defaults.size;
          break;
        }
      }
    }
  }

  attributeChangedCallback(attrName, oldValue, newValue) {
    if (!UniTextareaField.observedAttributes.includes(attrName)) {
      return;
    }

    this.#format(attrName, oldValue, newValue);

    switch (attrName) {
      case 'subject': {
        this.#nodes.subject.textContent = this.subject;
        break;
      }

      case 'message': {
        this.#nodes.message.textContent = this.message;
        break;
      }
    }
  }

  static get observedAttributes() {
    return Object.keys(defaults); // UniTextareaField.observedAttributes
  }

  static get supportedEvents() {
    return Object.keys(custumEvents).map(
      (key) => {
        return custumEvents[key];
      }
    );
  }

  #upgradeProperty(prop) {
    let value;

    if (UniTextareaField.observedAttributes.includes(prop)) {
      if (Object.prototype.hasOwnProperty.call(this, prop)) {
        value = this[prop];
        delete this[prop];
      } else {
        if (booleanAttrs.includes(prop)) {
          value = (this.hasAttribute(prop) || this.#config[prop]) ? true : false;
        } else if (objectAttrs.includes(prop)) {
          value = this.hasAttribute(prop) ? this.getAttribute(prop) : JSON.stringify(this.#config[prop]);
        } else {
          value = this.hasAttribute(prop) ? this.getAttribute(prop) : this.#config[prop];
        }
      }

      this[prop] = value;
    }
  }

  #setupEventListeners() {
    this.#data.elementController.abort?.();

    this.#nodes.textarea = this.querySelector('[slot=textarea]');

    if (this.#nodes.textarea) {
      this.#data.elementController = new AbortController();
      const signal = this.#data.elementController.signal;
      
      this.#nodes.textarea.addEventListener('input', this._onInput, { signal });
      this.#nodes.textarea.addEventListener('keydown', this._onKeydown, { signal });

      this._onInput();
    }
  }

  set subject(value) {
    if (value) {
      this.setAttribute('subject', value);
    } else {
      this.removeAttribute('subject');
    }
  }

  get subject() {
    return this.#config.subject;
  }

  set message(value) {
    if (value) {
      this.setAttribute('message', value);
    } else {
      this.removeAttribute('message');
    }
  }

  get message() {
    return this.#config.message;
  }

  set stat(value) {
    if (value) {
      this.setAttribute('stat', value);
    } else {
      this.removeAttribute('stat');
    }
  }

  get stat() {
    return this.#config.stat;
  }

  set appearance(value) {
    if (value) {
      this.setAttribute('appearance', value);
    } else {
      this.removeAttribute('appearance');
    }
  }

  get appearance() {
    return this.#config.appearance;
  }

  set size(value) {
    if (value) {
      this.setAttribute('size', value);
    } else {
      this.removeAttribute('size');
    }
  }

  get size() {
    return this.#config.size;
  }

  _onInput(evt) {
    const { textarea, counter } = this.#nodes;

    counter.dataset.maxlength = textarea.maxLength;
    counter.textContent = textarea.value.length;

    if (evt && this.stat === 'invalid') {
      this.stat = '';
    }
  }

  _onKeydown(evt) {
    const { key, isComposing } = evt;

    if (key === 'Enter' && isComposing) {
      event.preventDefault();
    }
  }

  _onSlotchange() {
    this.#setupEventListeners();
  }

  refresh() {
    this.hidden = true;
    this.offsetHeight;
    this.hidden = false;
  }
}

// define web component
const S = _wcl.supports();
const T = _wcl.classToTagName('UniTextareaField');
if (S.customElements && S.shadowDOM && S.template && !window.customElements.get(T)) {
  window.customElements.define(_wcl.classToTagName('UniTextareaField'), UniTextareaField);
}