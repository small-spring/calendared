import { App, Plugin } from "obsidian";

type TPlugin = Plugin & { app: App }
export class PluginService {
  private static instance: TPlugin | null

  static init(plugin: Plugin) {
    this.instance = plugin
  }

  static getPlugin() {
    return this.instance
  }
}
