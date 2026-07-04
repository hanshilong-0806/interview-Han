const demo=(target: any)=>{
    console.log('name:',target.name);
    target.isDemo=true;
}
function fun (target:any){
    target.sex=20
}
@fun
@demo
class Tex{
    static isDemo:boolean;
    static sex:number

}
console.log('Tex-isDemo :',Tex.isDemo,',','Tex-sex:',Tex.sex);
