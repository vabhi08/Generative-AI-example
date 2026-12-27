import {loadConfig} from './config'
import { startApi } from './api'
import { startWorker } from './worker'

const cfg = loadConfig()
const state = {ready:false}

if(cfg.role === 'api') await startApi(cfg.state);
else if (cfg.role === 'worker') await startWorker(cfg, state)
else throw new Error(`Unknown ROLE " ${cfg.role} ". Use api or worker. `)