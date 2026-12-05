const asyncHandler = (fn) => async (req,res,next) => {
    try {
        await fn(req,res,next)
    } catch (error) {
        res.status(error.code || 500).json({    // this is the error handling part, this can also be defined at the end of the server.js or app.js file as a middleware, so that all the error can be handled there, and we only have to write here next(error) to pass it to the next middleware
            success : false,
            message: error.message
        })
    }
}

export {asyncHandler};