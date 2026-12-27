import { randomUUID } from "node:crypto";
import express from express;
import {makeKafka} from './kafka';
import {validateTicketInput} from './processor'
import {healthApp} from './health'
import {log, onShutdown} from './util'

export async function startApi(cfg, state) {
    const producer = makeKafka(cfg).producer({idempotent: true, maxInFlightRequests: 1})
    await producer.connect()

    const app = healthApp(state)
    app.use(express.json({limit:'32kb'}))

    app.post('/tickets', async (req, res) => {
        const parsed = validateTicketInput(req.body)
        if(!parsed.ok) return res.status(400).json({error: parsed.error})
        
        const ticket = { id: randomUUID, ...parsed.value, receivedAt: new Date().toISOString()}
        await producer.send({topic: cfg.inTopic, message:[{key: ticket.id, value: JSON.stringify(ticket)}]})
        res.status(202).json({id: ticket.id, status: 'queued'})
    })

    app.use((err, _req, res, _next) => {
        log('error', 'request failed', { err: err.message})
        res.status(err.status ?? 500).json({error: err.status ? err.message: 'internal error'});        
    })

    const server = app.listen(cfg.port, () => {
        state.ready = true;
        log('info', 'api listening', {port: cfg.port})
    });

    onShutdown(async () =>{
        state.ready = false;
        await new Promise((resolve) => server.close(resovle))
        await producer.disconnect()
    });
}