const Events = require("events")

class Logger extends Events{
    logs(a,b){
        this.emit('colculiator', a + b, a*b)
    }
}

const logger = new Logger()

logger.on('colculiator', (data, data1) =>{
    console.log(data, data1);
    
})

logger.logs(2,4)
logger.logs(5,7)