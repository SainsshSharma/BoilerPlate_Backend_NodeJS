class ApiResponse{
    constructor(statusCode,data,message="Success"){
        this.statusCode=statusCode
        this.data=data
        this.message=message
        this.success=statusCode<400 
    }
}

function sendResponse(res,apiRespone){
    const code=Number(apiRespone?.statusCode)
    return res.status(code).json(apiRespone)
}

export  {ApiResponse,sendResponse}