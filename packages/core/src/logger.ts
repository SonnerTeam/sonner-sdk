export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LEVEL_ORDER: Record<LogLevel, number> = { debug: 0, info: 1, warn: 2, error: 3 };

export class Logger {
  private level: LogLevel;
  constructor(level: LogLevel = (process.env.LOG_LEVEL as LogLevel) ?? 'info') {
    this.level = level;
  }

  private shouldLog(lvl: LogLevel) {
    return LEVEL_ORDER[lvl] >= LEVEL_ORDER[this.level];
  }

  debug(...args: unknown[]) {
    if (this.shouldLog('debug')) console.debug('[sonner][debug]', ...args);
  }
  info(...args: unknown[]) {
    if (this.shouldLog('info')) console.info('[sonner][info]', ...args);
  }
  warn(...args: unknown[]) {
    if (this.shouldLog('warn')) console.warn('[sonner][warn]', ...args);
  }
  error(...args: unknown[]) {
    if (this.shouldLog('error')) console.error('[sonner][error]', ...args);
  }
}

export const logger = new Logger();
