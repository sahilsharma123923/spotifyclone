const jwt=require('jsonwebtoken')

async function authArtist(req,res,next){
     try {
            const token = req.cookies.token;
    
            if (!token) {
                return res.status(401).json({
                    message: "Unauthorized"
                });
            }
    
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
            if (decoded.role !== "artist") {
                return res.status(403).json({
                    message: "Only artists can create music."
                });
            }
            
            req.user=decoded;
            
            next();

             } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
}
async function authUser(req,res,next) {
    try {
            const token = req.cookies.token;
    
            if (!token) {
                return res.status(401).json({
                    message: "Unauthorized"
                });
            }
    
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
            if (decoded.role !== "user") {
                return res.status(403).json({
                    message: "Only user can access music."
                });
            }
            
            req.user=decoded;
            
            next();

             } catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

module.exports={authArtist , authUser}