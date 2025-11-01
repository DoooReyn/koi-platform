import { __private, sys } from "cc";
import { Koi, KoiPlugin } from "koi-core";

@Koi.Reg("Platform")
export class KoiPlatform extends KoiPlugin {
    override name = "Koi.Plugin.Platform";
    override version = "1.0.0";
    override description = "平台鉴定插件";
    override author = "Koi Team | DoooReyn";
    override onAttach(): void {}
    override onDetach(): void {}

    /** 操作系统 */
    public os: __private._pal_system_info_enum_type_operating_system__OS = sys.os;
    /** 平台 */
    public platform: __private._pal_system_info_enum_type_platform__Platform = sys.platform;
    /** 是否原生设备 */
    public native = sys.isNative;
    /** 是否移动设备 */
    public mobile = sys.isMobile;
    /** 是否 Web 浏览器 */
    public browser = sys.isBrowser;
    /** 是否 MacOS */
    public macos = this.os === sys.OS.OSX;
    /** 是否 Windows */
    public windows = this.os === sys.OS.WINDOWS;
    /** 是否 Linux */
    public linux = this.os === sys.OS.LINUX;
    /** 是否桌面设备 */
    public desktop = this.macos || this.windows || this.linux;
    /** 是否鸿蒙设备 */
    public ohos = this.os === sys.OS.OHOS;
    /** 是否安卓设备 */
    public android = this.os === sys.OS.ANDROID;
    /** 是否 iOS 设备 */
    public ios = this.os === sys.OS.IOS;
    /** 是否原生移动设备 */
    public mobileNative = this.native && this.mobile;
    /** 是否原生桌面设备 */
    public desktopNative = this.native && this.desktop;
    /** 是否 iOS 原生设备 */
    public iosNative = this.native && this.ios;
    /** 是否安卓原生设备 */
    public androidNative = this.native && this.android;
    /** 是否鸿蒙原生设备 */
    public ohosNative = this.native && this.ohos;
    /** 是否移动浏览器设备 */
    public mobileBrowser = this.browser && this.mobile;
    /** 是否桌面浏览器设备 */
    public desktopBrowser = this.browser && this.desktop;
    /** 是否 iOS 浏览器设备 */
    public iosBrowser = this.browser && this.ios;
    /** 是否安卓浏览器设备 */
    public androidBrowser = this.browser && this.android;
    /** 是否鸿蒙浏览器设备 */
    public ohosBrowser = this.browser && this.ohos;
    /** 是否微信小游戏 */
    public wxGame = this.platform === sys.Platform.WECHAT_GAME;
    /** 是否华为小游戏 */
    public hwGame = this.platform === sys.Platform.HUAWEI_QUICK_GAME;
    /** 是否小米小游戏 */
    public xmGame = this.platform === sys.Platform.XIAOMI_QUICK_GAME;
    /** 是否抖音小游戏 */
    public ttGame = this.platform === sys.Platform.BYTEDANCE_MINI_GAME;
    /** 是否淘宝小游戏 */
    public tbGame = this.platform === sys.Platform.TAOBAO_MINI_GAME;
    /** 是否支付宝小游戏 */
    public zfbGame = this.platform === sys.Platform.ALIPAY_MINI_GAME;
    /** 是否荣耀小游戏 */
    public honorGame = this.platform === sys.Platform.HONOR_MINI_GAME;
    /** 是否 OPPO 小游戏 */
    public oppoGame = this.platform === sys.Platform.OPPO_MINI_GAME;
    /** 是否 VIVO 小游戏 */
    public vivoGame = this.platform === sys.Platform.VIVO_MINI_GAME;
}
