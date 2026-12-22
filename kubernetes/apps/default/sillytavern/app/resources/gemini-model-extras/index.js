/**
 * Adds Gemini 4 models released after the SillyTavern build to the Google AI Studio
 * and Google Vertex AI model pickers. Both pickers are static lists in public/index.html,
 * so new model IDs cannot be selected from the UI until they are added.
 *
 * Third-party extensions activate after SillyTavern applies saved settings. When a
 * saved model is not yet in the picker, SillyTavern falls back to its default model
 * and saves it. This extension remembers the chosen model in its own settings and
 * restores it once its option exists, and switches Vertex AI region from us-central1
 * to global for Gemini 4 models (which 404 on us-central1).
 */
import { saveSettingsDebounced, settings } from '../../../../script.js';
import { eventSource, event_types } from '../../../events.js';
import { extension_settings } from '../../../extensions.js';
import { oai_settings } from '../../../openai.js';

const SETTINGS_KEY = 'geminiModelExtras';
const OPTGROUP_LABEL = 'Gemini 4';
const EXTRA_MODELS = [
    'gemini-4-neon',
    'gemini-4-hydrogen',
    'gemini-4-carbon',
    'gemini-4-argon',
];

const TARGETS = [
    { selectId: 'model_google_select', settingKey: 'google_model', storeKey: 'google' },
    { selectId: 'model_vertexai_select', settingKey: 'vertexai_model', storeKey: 'vertexai' },
];

function isExtraModel(id) {
    return EXTRA_MODELS.includes(id);
}

function findOption(select, value) {
    for (const option of select.options) {
        if (option.value === value) {
            return option;
        }
    }
    return null;
}

function ensureOptgroup(select) {
    for (const child of select.children) {
        if (child.tagName === 'OPTGROUP' && child.label === OPTGROUP_LABEL) {
            return child;
        }
    }
    const group = document.createElement('optgroup');
    group.label = OPTGROUP_LABEL;
    select.prepend(group);
    return group;
}

function ensureGlobalRegionForGemini4(model) {
    if (!model.startsWith('gemini-4-')) {
        return;
    }
    if (!oai_settings.vertexai_region || oai_settings.vertexai_region === 'us-central1') {
        oai_settings.vertexai_region = 'global';
        $('#vertexai_region').val('global').trigger('input');
        saveSettingsDebounced();
        console.info('gemini-model-extras: switched vertexai_region to global for ' + model);
    }
}

function injectExtraModels() {
    for (const target of TARGETS) {
        const select = document.getElementById(target.selectId);
        if (!select) {
            continue;
        }

        const group = ensureOptgroup(select);
        for (const modelId of EXTRA_MODELS) {
            if (findOption(select, modelId)) {
                continue;
            }
            const option = document.createElement('option');
            option.value = modelId;
            option.textContent = modelId;
            group.appendChild(option);
            console.debug('gemini-model-extras: added ' + modelId + ' to #' + target.selectId);
        }
    }
}

function rememberModel(target) {
    const model = String($('#' + target.selectId).val() || '');
    if (model && extension_settings[SETTINGS_KEY][target.storeKey] !== model) {
        extension_settings[SETTINGS_KEY][target.storeKey] = model;
        saveSettingsDebounced();
    }
    if (target.storeKey === 'vertexai' && model) {
        ensureGlobalRegionForGemini4(model);
    }
}

function restoreRememberedModels() {
    for (const target of TARGETS) {
        const loadedModel = settings?.oai_settings?.[target.settingKey];
        const model = extension_settings[SETTINGS_KEY][target.storeKey] ?? (isExtraModel(loadedModel) ? loadedModel : null);

        if (!isExtraModel(model) || oai_settings[target.settingKey] === model) {
            continue;
        }

        console.info('gemini-model-extras: restoring ' + model + ' over load-time fallback ' + oai_settings[target.settingKey]);
        $('#' + target.selectId).val(model).trigger('change');
        if (target.storeKey === 'vertexai') {
            ensureGlobalRegionForGemini4(model);
        }
        saveSettingsDebounced();
    }
}

extension_settings[SETTINGS_KEY] ??= {};
injectExtraModels();
restoreRememberedModels();
for (const target of TARGETS) {
    rememberModel(target);
    $('#' + target.selectId).on('change', () => rememberModel(target));
}
eventSource.on(event_types.APP_READY, injectExtraModels);
eventSource.on(event_types.SETTINGS_LOADED, injectExtraModels);
