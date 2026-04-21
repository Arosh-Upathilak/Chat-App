import jwt from 'jsonwebtoken';
import "dotenv/config"


export const sendToken = async(user: UserProps):Promise<string> =>{
    try{
        const accessToken = jwt.sign(
            {id: user.id},
            process.env.JWT_SECRET_KEY as string,
            {expiresIn: '7d'}
        )
        return accessToken;
    }catch(error: any){
        console.log(error)
        throw error;
    }
}