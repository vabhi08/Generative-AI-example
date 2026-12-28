// TODO: JSON logger that attaches requestId and userId from AsyncLocalStorage.
export const log = (level, msg, extra = {}) =>
  console.log(JSON.stringify({ time: new Date().toISOString(), level, msg, ...extra }));
