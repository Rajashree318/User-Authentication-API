const jwt = require('jsonwebtoken');
const jwtMiddileWare = (req,res,next)=>{
    const token = req.headers.authorization.split(' ')[1];
    if(!token) return res.status(401).json({message:'Unauthorized'});
    try{
        const decode = jwt.verify(token,process.env.JWT_SECRET)
        req.user = decode;
        next();
    }
        catch(err){
            return res.status(401).json({message:'Unauthorized'});
        }
    }

    const generateToken = (userData)=>{
        return jwt.sign(userData,process.env.JWT_SECRET,{expiresIn:'24h'})

    }
module.exports = { jwtMiddileWare, generateToken }