export const API_KEY = 'AIzaSyClh4j8RCSfXvEJ3cLc2L2ZG1PJ2dEb4Bg';


export const value_convertor =(value)=>{
 if(value>=1000000){
 return Math.floor(value/1000000)+"M";
 }else if(value>=1000){
 return Math.floor(value/1000)+ "K";
 }
 else{
    return value
 }
}