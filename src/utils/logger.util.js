import * as morgan from "morgan"
import * as fs from "fs"
import * as path from "path"

export class HttpLogger{

    requestStream
    errorStream
    emailStream
    static instance

    constructor(httpFilePath="http.log", errorFilePath="error.log",emailFilePath="email.log",directory){
        // Sinlge instance of logger through out the process
        if(HttpLogger.instance instanceof HttpLogger) return HttpLogger.instance
        HttpLogger.instance=this
        if(!fs.existsSync(directory))
            fs.mkdirSync(directory)
        
        // Creating a write stream
        this.requestStream=fs.createWriteStream(path.join(directory,httpFilePath), {flags:'a'})
        this.errorStream=fs.createWriteStream(path.join(directory,errorFilePath), {flags:'a'})
        this.emailStream=fs.createWriteStream(path.join(directory,emailFilePath), {flags:'a'})
        return this
    }

    httpRequestLogger=()=>{
        let stream=this.requestStream
        return morgan("combined", {
            skip: function (req, res) { return res.statusCode == 404 },
            stream,
        })
    }

    errorLogger=(req=undefined,message)=>{
        let date=new Date()
        let formatMessage=""
        let totalSpace=100
        let logHeader=req?
            req.path+" "+ `${date.getFullYear()}/${date.getMonth()}/${date.getDay()} ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`:
            `Internal database query ${date.getFullYear()}/${date.getMonth()}/${date.getDay()} ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
        let times=(totalSpace-logHeader.length)/2
        formatMessage+="-".repeat(times)
        formatMessage+= logHeader
        formatMessage+="-".repeat(times)+"\n\n"
        formatMessage+=message.stack
        formatMessage+="\n\n"+"-".repeat(totalSpace)+"\n\n"
        this.errorStream.write(formatMessage)
    }

    emailLogger=(err,from,to)=>{
            let date=new Date()
            let formatMessage=""
            let totalSpace=100
            let logHeader=`Email sent from ${from} to ${to} failed at ${date.getFullYear()}/${date.getMonth()}/${date.getDay()} ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
            let times=(totalSpace-logHeader.length)/2
            formatMessage+="-".repeat(times)
            formatMessage+= logHeader
            formatMessage+="-".repeat(times)+"\n\n"
            formatMessage+=err.stack
            formatMessage+="\n\n"+"-".repeat(totalSpace)+"\n\n"
            this.emailStream.write(formatMessage)
    }
}

export const logger=new HttpLogger("http.log","error.log","email.log","./log")