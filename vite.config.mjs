/*
 文件的作用是将react的规则插件挂给vite识别
 react是一个框架
 vite则充当将框架翻译成浏览器能够看懂的语言的角色
 但是需要给vite提供一个翻译的准则
*/

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});