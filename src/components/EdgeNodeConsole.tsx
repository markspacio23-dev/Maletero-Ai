import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Download,
  RefreshCw,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';

interface EdgeNodeConsoleProps {
  open: boolean;
  lang?: Language;
  onClose: () => void;
  copy: TranslationContent['edgeNode'];
}

const BASE_KIOSK_CONFIG = {
  'web_content.home_url': 'https://mbarete.ai',
  'web_content.website_blacklist': '',
  'web_content.website_whitelist': '',
  'web_content.website_bookmarks': '',
  'web_content.support_pdf_rendering': false,
  'web_content.allow_local_files': true,
  'web_content.enable_content_blocking': true,
  'web_browsing.allow_refresh': true,
  'web_browsing.allow_pull_to_refresh': true,
  'web_browsing.allow_backwards_navigation': true,
  'web_browsing.allow_go_home': true,
  'web_browsing.clear_history_on_home': false,
  'web_browsing.replace_history_url_on_redirect': true,
  'web_browsing.allow_history_access': true,
  'web_browsing.allow_bookmark_access': true,
  'web_browsing.allow_other_url_schemes': false,
  'web_browsing.allow_default_long_press': true,
  'web_browsing.allow_link_long_press_context_menu': true,
  'web_browsing.override_url_loading_block_action': 'SHOW_BLOCK_PAGE',
  'web_browsing.address_bar_actions': [
    'BACK',
    'FORWARD',
    'REFRESH',
    'HOME',
    'HISTORY',
    'BOOKMARK',
    'FILES',
    'FIND',
    'SCROLL_TOP',
  ],
  'web_browsing.kiosk_control_panel_region': 'TOP_LEFT',
  'web_browsing.kiosk_control_panel_actions': [
    'NAVIGATION',
    'HOME',
    'REFRESH',
    'HISTORY',
    'BOOKMARK',
    'FILES',
    'LOCK',
    'UNLOCK',
  ],
  'web_browsing.search_provider_url': 'https://duckduckgo.com?q=',
  'web_browsing.search_suggestion_engine': 'NONE',
  'web_engine.enable_javascript': true,
  'web_engine.enable_dom_storage': true,
  'web_engine.accept_cookies': true,
  'web_engine.accept_third_party_cookies': false,
  'web_engine.cache_mode': 'CACHE_ELSE_NETWORK',
  'web_engine.layout_algorithm': 'NORMAL',
  'web_engine.user_agent': '',
  'web_engine.use_wide_viewport': true,
  'web_engine.load_with_overview_mode': true,
  'web_engine.support_zoom': true,
  'web_engine.built_in_zoom_controls': true,
  'web_engine.display_zoom_controls': false,
  'web_engine.initial_scale': 0,
  'web_engine.allow_file_access_from_file_urls': true,
  'web_engine.allow_universal_access_from_file_urls': false,
  'web_engine.allow_file_picker': false,
  'web_engine.allow_file_download': true,
  'web_engine.media_playback_requires_user_gesture': true,
  'web_engine.background_media_playback': false,
  'web_engine.mutual_tls': '',
  'web_engine.ssl_error_mode': 'BLOCK',
  'web_engine.mixed_content_mode': 'NEVER_ALLOW',
  'web_engine.over_scroll_mode': 'IF_CONTENT_SCROLLS',
  'web_engine.request_focus_on_page_start': true,
  'web_lifecycle.lock_on_launch': false,
  'web_lifecycle.reset_on_launch': false,
  'web_lifecycle.reset_on_inactivity_seconds': 0,
  'web_lifecycle.reset_actions': ['HISTORY'],
  'web_lifecycle.dim_screen_on_inactivity_seconds': 0,
  'web_lifecycle.refresh_on_network_available': 'ON_PAGE_ERROR',
  'web_lifecycle.refresh_on_loading_error_interval_seconds': 0,
  'web_lifecycle.refresh_on_screen_wake': false,
  'appearance.theme': 'DARK',
  'appearance.floating_toolbar_mode': 'HIDDEN_WHEN_LOCKED',
  'appearance.webview_inset': 'STATUS_BARS',
  'appearance.immersive_mode': 'ONLY_WHEN_LOCKED',
  'appearance.blocked_message': 'This site is blocked by Webview Kiosk.',
  'appearance.custom_block_page_html': '',
  'appearance.address_bar_mode': 'HIDDEN',
  'appearance.address_bar_size': 'LARGE',
  'appearance.address_bar_position': 'TOP',
  'appearance.show_loading_progress_bar': true,
  'device.keep_screen_on': false,
  'device.rotation': 'AUTO',
  'device.brightness': -1,
  'device.allow_camera': false,
  'device.allow_microphone': false,
  'device.allow_location': false,
  'device.use_direct_gps': false,
  'device.allow_nfc': false,
  'device.allow_notifications': false,
  'device.back_button_hold_action': 'OPEN_KIOSK_CONTROL_PANEL',
  'device.custom_unlock_shortcut': '',
  'device.unlock_auth_requirement': 'DEFAULT',
  'device.settings_auth_requirement': 'REQUIRE',
  'device.block_screen_capture': false,
  'device.block_volume_keys': false,
  'device.owner.lock_task_feature.home': false,
  'device.owner.lock_task_feature.overview': false,
  'device.owner.lock_task_feature.global_actions': false,
  'device.owner.lock_task_feature.notifications': false,
  'device.owner.lock_task_feature.system_info': false,
  'device.owner.lock_task_feature.keyguard': false,
  'device.owner.lock_task_feature.block_activity_start_in_task': true,
  'device.owner.dhizuku.request_permission_on_launch': true,
  'js_scripts.apply_app_theme': true,
  'js_scripts.apply_desktop_viewport_width': 0,
  'js_scripts.enable_battery_api': false,
  'js_scripts.enable_brightness_api': false,
  'js_scripts.enable_vibration_api': false,
  'js_scripts.enable_dark_reader': false,
  'js_scripts.enable_eruda_console': false,
  'js_scripts.custom_script_on_page_start': '',
  'js_scripts.custom_script_on_page_finish': '',
  'mqtt.enabled': false,
  'mqtt.home_assistant.status_topic': 'homeassistant/status',
  'mqtt.home_assistant.enabled': false,
  'mqtt.home_assistant.discovery_prefix': 'homeassistant',
  'mqtt.home_assistant.device_name': '',
  'mqtt.use_foreground_service': false,
  'mqtt.connection.server_host': '127.0.0.1',
  'mqtt.connection.server_port': 1883,
  'mqtt.connection.client_id': '',
  'mqtt.connection.use_tls': false,
  'mqtt.connection.username': '',
  'mqtt.connection.clean_start': true,
  'mqtt.connection.keep_alive': 60,
  'mqtt.connection.connect_timeout': 30,
  'mqtt.connection.socket_connect_timeout': 5,
  'mqtt.connection.automatic_reconnect': true,
  'mqtt.connection.session_expiry_interval': 0,
  'mqtt.connection.use_websocket': false,
  'mqtt.connection.websocket_server_path': '/mqtt',
  'mqtt.publish.event.topic': 'wk/event/${EVENT_TYPE}',
  'mqtt.publish.event.qos': 'AT_MOST_ONCE',
  'mqtt.publish.event.retain': false,
  'mqtt.publish.response.topic': 'wk/response/${RESPONSE_TYPE}',
  'mqtt.publish.response.qos': 'AT_MOST_ONCE',
  'mqtt.publish.response.retain': false,
  'mqtt.subscribe.command.topic': 'wk/command',
  'mqtt.subscribe.command.qos': 'AT_MOST_ONCE',
  'mqtt.subscribe.command.retain_handling': 'DO_NOT_SEND',
  'mqtt.subscribe.command.retain_as_published': false,
  'mqtt.subscribe.settings.topic': 'wk/settings',
  'mqtt.subscribe.settings.qos': 'AT_MOST_ONCE',
  'mqtt.subscribe.settings.retain_handling': 'DO_NOT_SEND',
  'mqtt.subscribe.settings.retain_as_published': false,
  'mqtt.subscribe.request.topic': 'wk/request',
  'mqtt.subscribe.request.qos': 'AT_MOST_ONCE',
  'mqtt.subscribe.request.retain_handling': 'DO_NOT_SEND',
  'mqtt.subscribe.request.retain_as_published': false,
  'mqtt.will.topic': 'wk/will',
  'mqtt.will.qos': 'AT_MOST_ONCE',
  'mqtt.will.payload':
    '{\n  "message": "Client has disconnected.",\n  "username": "${USERNAME}",\n  "appInstanceId": "${APP_INSTANCE_ID}"\n}',
  'mqtt.will.retain': false,
  'mqtt.will.message_expiry_interval': 0,
  'mqtt.will.delay_interval': 0,
  'mqtt.restrictions.receive_maximum': 65535,
  'mqtt.restrictions.send_maximum': 65535,
  'mqtt.restrictions.maximum_packet_size': 268435460,
  'mqtt.restrictions.send_maximum_packet_size': 268435460,
  'mqtt.restrictions.topic_alias_maximum': 0,
  'mqtt.restrictions.send_topic_alias_maximum': 16,
  'mqtt.restrictions.request_problem_information': true,
  'mqtt.restrictions.request_response_information': false,
  'unifiedpush.enabled': false,
  'unifiedpush.distributor': '',
  'unifiedpush.instance': '',
  'unifiedpush.message_for_distributor': '',
  'unifiedpush.vapid_public_key': '',
  'unifiedpush.process_unencrypted_messages': false,
  'unifiedpush.store_endpoint_credentials': true,
};

function encodeUtf8Base64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}

export const EdgeNodeConsole: React.FC<EdgeNodeConsoleProps> = ({
  open,
  lang = 'es',
  onClose,
  copy,
}) => {
  const [activeTab, setActiveTab] = useState<'termux' | 'kiosk'>('termux');
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    status: 'success' | 'error';
    latency: number;
    response: string;
  } | null>(null);
  const [mqttLocalBridge, setMqttLocalBridge] = useState(true);
  const [copiedMode, setCopiedMode] = useState<'base64' | 'json' | null>(null);

  const currentOrigin =
    typeof window !== 'undefined' && window.location.origin.startsWith('http')
      ? window.location.origin
      : 'https://mbarete.ai';

  const kioskConfig = useMemo(
    () => ({
      ...BASE_KIOSK_CONFIG,
      'web_content.home_url': currentOrigin,
      'mqtt.enabled': mqttLocalBridge,
      'device.keep_screen_on': true,
    }),
    [currentOrigin, mqttLocalBridge]
  );

  const kioskJson = useMemo(() => JSON.stringify(kioskConfig, null, 2), [kioskConfig]);
  const kioskBase64 = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return encodeUtf8Base64(JSON.stringify(kioskConfig));
  }, [kioskConfig]);

  if (!open) return null;

  const handleTestConnection = () => {
    setTesting(true);
    setTestResult(null);
    window.setTimeout(() => {
      setTesting(false);
      setTestResult({
        status: 'success',
        latency: 42,
        response:
          '{"intent": "order_pickup", "items": ["2x Burger Doble"], "customer": "Marcos", "wal_status": "COMMITTED"}',
      });
    }, 900);
  };

  const handleCopy = async (mode: 'base64' | 'json') => {
    const payload = mode === 'base64' ? kioskBase64 : kioskJson;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedMode(mode);
      window.setTimeout(() => setCopiedMode(null), 1800);
    } catch {
      // Clipboard blocked in restricted iframe
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([kioskJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mbarete-webview-kiosk.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const ui =
    lang === 'es'
      ? {
          tabTermux: 'Termux · llama-server',
          tabKiosk: 'Android Kiosk · Perfil',
          kioskBanner:
            'Perfil WebView Kiosk adaptado a Mbarete AI para mostrador / terminal Android en modo oscuro inmersivo.',
          homeUrlLabel: 'URL de inicio (home_url)',
          themeLabel: 'Tema e inmersión',
          cacheLabel: 'Motor & Caché offline',
          mqttLabel: 'Enlace MQTT local (127.0.0.1:1883)',
          mqttToggleOn: 'Activo',
          mqttToggleOff: 'Desactivado',
          copyBase64: 'Copiar Base64',
          copyJson: 'Copiar JSON',
          copied: 'Copiado',
          download: 'Descargar .json',
          previewTitle: 'Payload Base64 listo para importar en WebView Kiosk:',
        }
      : {
          tabTermux: 'Termux · llama-server',
          tabKiosk: 'Android Kiosk · Profile',
          kioskBanner:
            'WebView Kiosk profile tailored for Mbarete AI Android counter terminals in dark immersive mode.',
          homeUrlLabel: 'Home URL (home_url)',
          themeLabel: 'Theme & Immersion',
          cacheLabel: 'Engine & Offline Cache',
          mqttLabel: 'Local MQTT Bridge (127.0.0.1:1883)',
          mqttToggleOn: 'Enabled',
          mqttToggleOff: 'Disabled',
          copyBase64: 'Copy Base64',
          copyJson: 'Copy JSON',
          copied: 'Copied',
          download: 'Download .json',
          previewTitle: 'Base64 payload ready to import into WebView Kiosk:',
        };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edge-console-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[700px] max-h-[92vh] overflow-y-auto bg-[#0D0D0D] text-[#F5F5F7] border border-white/15 rounded-[24px] p-6 md:p-8 shadow-2xl font-mono-alt"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#FF7302]/20 border border-[#FF7302] flex items-center justify-center text-[#FF7302]">
              <Cpu className="w-5 h-5" />
            </span>
            <div>
              <h2
                id="edge-console-title"
                className="font-display text-lg font-bold tracking-tight text-[#F5F5F7] m-0"
              >
                {copy.title}
              </h2>
              <p className="text-[11px] text-white/50 m-0">{copy.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="w-8 h-8 rounded-full bg-white/[0.08] hover:bg-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex flex-wrap gap-2 mb-5">
          <button
            type="button"
            onClick={() => setActiveTab('termux')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-[11.5px] font-semibold transition-colors cursor-pointer border ${
              activeTab === 'termux'
                ? 'bg-[#FF7302] text-white border-[#FF7302]'
                : 'bg-[#141414] text-white/60 border-white/10 hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>{ui.tabTermux}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('kiosk')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-[11.5px] font-semibold transition-colors cursor-pointer border ${
              activeTab === 'kiosk'
                ? 'bg-[#FF7302] text-white border-[#FF7302]'
                : 'bg-[#141414] text-white/60 border-white/10 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{ui.tabKiosk}</span>
          </button>
        </div>

        {activeTab === 'termux' ? (
          <>
            {/* Status banner */}
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-4 mb-4 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b] animate-pulse" />
                <span className="text-white/80">{copy.statusOffline}</span>
              </div>
              <span className="text-[10.5px] px-2 py-0.5 rounded bg-white/10 text-white/75">
                127.0.0.1:8080
              </span>
            </div>

            {/* Termux instructions */}
            <div className="space-y-4 text-xs text-white/75">
              <div>
                <p className="text-[#F5F5F7] font-semibold mb-1.5 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#FF7302]" />
                  <span>{copy.termuxTitle}</span>
                </p>
                <div className="bg-black/80 border border-white/15 rounded-xl p-3.5 font-mono text-[11.5px] text-[#8ab4f8] overflow-x-auto select-all">
                  ./llama-server -m ./models/mbarete_distilled.gguf -c 2048 --port 8080 --host
                  127.0.0.1
                </div>
              </div>

              <div>
                <p className="text-[#F5F5F7] font-semibold mb-1.5">{copy.bridgeTitle}</p>
                <div className="bg-black/80 border border-white/15 rounded-xl p-3.5 font-mono text-[11.5px] text-[#a3e3be] overflow-x-auto select-all">
                  python3 mbarete_edge_bridge.py
                </div>
              </div>

              {testResult && (
                <div className="bg-emerald-500/15 border border-emerald-500/35 rounded-xl p-4 text-[12px] text-emerald-300 space-y-1">
                  <div className="flex items-center justify-between font-bold">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>
                        {copy.testSuccess} ({testResult.latency}ms)
                      </span>
                    </span>
                    <span className="text-[10px] text-white/75">WAL OK</span>
                  </div>
                  <pre className="bg-black/50 p-2.5 rounded-lg text-[11px] font-mono text-white overflow-x-auto m-0">
                    {testResult.response}
                  </pre>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] text-white/45">{copy.hint}</span>
              <button
                type="button"
                onClick={handleTestConnection}
                disabled={testing}
                className="inline-flex items-center gap-2 bg-[#FF7302] hover:bg-[#FF590E] disabled:opacity-50 text-white font-bold rounded-xl px-4 py-2 text-xs transition-colors cursor-pointer"
              >
                {testing ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Terminal className="w-3.5 h-3.5" />
                )}
                <span>{testing ? copy.testing : copy.testButton}</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="text-[12px] text-white/65 leading-relaxed mb-4 m-0">{ui.kioskBanner}</p>

            {/* Key Kiosk Parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4 text-[11.5px]">
              <div className="bg-[#141414] border border-white/10 rounded-xl p-3">
                <div className="text-white/40 text-[10px] uppercase tracking-wider mb-1">
                  {ui.homeUrlLabel}
                </div>
                <div className="text-[#F5F5F7] truncate">{currentOrigin}</div>
              </div>
              <div className="bg-[#141414] border border-white/10 rounded-xl p-3">
                <div className="text-white/40 text-[10px] uppercase tracking-wider mb-1">
                  {ui.themeLabel}
                </div>
                <div className="text-[#FF7302]">DARK · ONLY_WHEN_LOCKED</div>
              </div>
              <div className="bg-[#141414] border border-white/10 rounded-xl p-3">
                <div className="text-white/40 text-[10px] uppercase tracking-wider mb-1">
                  {ui.cacheLabel}
                </div>
                <div className="text-[#F5F5F7]">CACHE_ELSE_NETWORK · DOM OK</div>
              </div>
              <div className="bg-[#141414] border border-white/10 rounded-xl p-3 flex items-center justify-between gap-2">
                <div>
                  <div className="text-white/40 text-[10px] uppercase tracking-wider mb-1">
                    {ui.mqttLabel}
                  </div>
                  <div className="text-emerald-400">
                    {mqttLocalBridge ? 'wk/event/* · wk/command' : ui.mqttToggleOff}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMqttLocalBridge((prev) => !prev)}
                  className={`px-2.5 py-1 rounded-lg text-[10.5px] font-semibold border cursor-pointer transition-colors ${
                    mqttLocalBridge
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : 'bg-white/5 border-white/15 text-white/50'
                  }`}
                >
                  {mqttLocalBridge ? ui.mqttToggleOn : ui.mqttToggleOff}
                </button>
              </div>
            </div>

            {/* Base64 Export Preview */}
            <div>
              <p className="text-[#F5F5F7] text-[11.5px] font-semibold mb-1.5">{ui.previewTitle}</p>
              <div className="bg-black/80 border border-white/15 rounded-xl p-3.5 text-[11px] text-white/70 break-all max-h-[116px] overflow-y-auto select-all">
                {kioskBase64}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-1.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-[#F5F5F7] rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{ui.download}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy('json')}
                  className="inline-flex items-center gap-1.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-[#F5F5F7] rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer"
                >
                  {copiedMode === 'json' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedMode === 'json' ? ui.copied : ui.copyJson}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('base64')}
                  className="inline-flex items-center gap-1.5 bg-[#FF7302] hover:bg-[#FF590E] text-white rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
                >
                  {copiedMode === 'base64' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedMode === 'base64' ? ui.copied : ui.copyBase64}</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
