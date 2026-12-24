# OCR / YOLO / HID / IME 内置功能

AutoJs6 二开项目：单机版安卓自动化，OCR、YOLO、HID 可勾选内置，
打包为单个 APK；双模式输入法（IME）默认内置。脚本 API 参考 EasyClick
写法，脚本端传参。

## 新增功能 API（按类型二级目录，EC 式写法：签名/参数表/返回值/示例/注意事项）

### 识别类

- [OCR 文字识别](ocrNcnn)：`ocr.newOcr()` 初始化/识别/区域/错误码
- [YOLO 目标检测](yoloNcnn)：`yolov8Api` 配置/加载权重/检测/诊断

### 控制类

- [HID 外设控制](hidEvent)：`hidEvent` 三通道/触摸/键盘，`bleEvent` 蓝牙
- [双模式输入法 ime](ime)：脚本模式直输中文

### 云控类

- [云控任务脚本 cloud](cloudScript)：`cloud.getTaskInfo`/`@params` 参数模板/词库
- [云控模式](cloudControl)：配对码/脚本库/任务下发

### 打包类

- [功能预检 features](features)：`features.isAvailable` / `hidTransports`
- [功能勾选与单 APK 打包](packagingFeatures)：勾选裁剪/模板/包体

### 规范汇总

- [脚本 API 规范（汇总版）](ocrYoloHidApi)：全部方法参数/默认值/错误码汇总核对版

## 文档（现行口径）

- [脚本 API 规范](ocrYoloHidApi)：`ocr.newOcr()` / `yolov8Api` /
  `hidEvent` / `bleEvent` / `features` / `ime` 逐方法参数、默认值、
  返回值与错误码（正式版，含已知不一致清单）
- [内置双模式输入法](ime)：正常拼音模式 / 脚本模式、`ime` 接口
- [功能勾选与单 APK 打包](packagingFeatures)：project.json 勾选、8 模板矩阵、
  权限、模型内嵌/外置、包体实测、全功能模板按勾选裁剪（§9）
- [官方 API 文档覆盖索引](https://github.com/Z999-999-999/AutoJs6/blob/feature/ocr-yolo-hid/docs/ocr-yolo-hid/OFFICIAL-API-COVERAGE.md)：上游官方接口文档的覆盖情况
- [完成度与真机调试清单](https://github.com/Z999-999-999/AutoJs6/blob/feature/ocr-yolo-hid/docs/ocr-yolo-hid/STATUS.md)：验证状态与真机记录（诚实口径）
- [云控模式](cloudControl)：打包内置云控、配对码、脚本库任务下发（一期已实现并真机验收）
- [打包减少特征（R8 混淆模板已实现并真机验证）](https://github.com/Z999-999-999/AutoJs6/blob/feature/ocr-yolo-hid/docs/ocr-yolo-hid/PACKAGING-ANTIFINGERPRINT-DESIGN.md)：随机包名/证书/组件类名评估与分期（设计稿，未实现）
- [CI 编译验证](https://github.com/Z999-999-999/AutoJs6/blob/feature/ocr-yolo-hid/docs/ocr-yolo-hid/CI.md)

## 文档（历史/调研，口径可能陈旧）

以下保留早期方案与调研过程，与现行实现冲突时以上面现行文档为准：

- [架构蓝图](https://github.com/Z999-999-999/AutoJs6/blob/feature/ocr-yolo-hid/docs/ocr-yolo-hid/ARCHITECTURE.md)（方案草案，含已放弃的 ESP32/ONNX 设想）
- [实施计划](https://github.com/Z999-999-999/AutoJs6/blob/feature/ocr-yolo-hid/docs/ocr-yolo-hid/IMPLEMENTATION-PLAN.md)
- [Phase 0 验证清单](https://github.com/Z999-999-999/AutoJs6/blob/feature/ocr-yolo-hid/docs/ocr-yolo-hid/PHASE0-CHECKLIST.md)
- [HID 安卓端 + 脚本桥接](https://github.com/Z999-999-999/AutoJs6/blob/feature/ocr-yolo-hid/docs/ocr-yolo-hid/HID-ANDROID-BRIDGE.md)（staging 说明，蓝牙等状态已过期）
- [HID 开源方案调研](https://github.com/Z999-999-999/AutoJs6/blob/feature/ocr-yolo-hid/docs/ocr-yolo-hid/HID-RESEARCH.md)
- [YOLO 插件核查](https://github.com/Z999-999-999/AutoJs6/blob/feature/ocr-yolo-hid/docs/ocr-yolo-hid/YOLO-PLUGIN-AUDIT.md)
- [YOLO API 草案](https://github.com/Z999-999-999/AutoJs6/blob/feature/ocr-yolo-hid/docs/ocr-yolo-hid/YOLO-API-DRAFT.md)（已被脚本 API 规范 §3 取代）

主控端（Ubuntu HID host）说明见 [`hid-host/README.md`](https://github.com/Z999-999-999/AutoJs6/blob/feature/ocr-yolo-hid/hid-host/README.md)。

## 示例

`examples/ocr-yolo-hid/` 单独成夹、随仓库内置，每份都是可直接运行的完整脚本：

- OCR：`examples/ocr-yolo-hid/ocr.js`（打包勾选：OCR）
- YOLO：`examples/ocr-yolo-hid/yolo.js`（打包勾选：YOLO）
- HID：`examples/ocr-yolo-hid/hid.js`（打包勾选：HID）
- IME：`examples/ocr-yolo-hid/ime.js`（无需勾选，默认内置）
- 综合：`examples/ocr-yolo-hid/ocr-yolo-hid.js`（OCR + YOLO + HID）
- 冒烟：`examples/ocr-yolo-hid/wrapper-smoke.js`（无模型验证实例面/错误面）
- 示例说明：`examples/ocr-yolo-hid/README.md`

类型声明见 `types/autojs6-extensions.d.ts`，
功能勾选配置 schema 见 `schemas/project-features.schema.json`。
未勾选对应功能却调用入口接口会抛 `FEATURE_NOT_INCLUDED`，
脚本可用 `features.isAvailable("ocr" | "yolo" | "hid")` 预检、
`features.hidTransports()` 查本包打包的 HID 通道。


> 本页为 Z999-999-999 二开 fork 的新增功能文档，在线文档与离线文档同步更新。源码仓库：https://github.com/Z999-999-999/AutoJs6 （分支 feature/ocr-yolo-hid）
