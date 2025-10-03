// class Bankaccount
// {
//     customername:string;
//     accountno:number;
//     acctype:string;

//     constructor (customername:string,accountno:number,acctype:string) ;
// {
//     this.customername=customername;
//     this.accountno=
// }        
// }


class Bankaccount1
{
    public Owner:String;
    private balance:number;
    protected accounttype:string;


    constructor(Owner:string,balance:number,accounttype:string)
    {
        this.Owner=Owner;
      this.accounttype=accounttype;
        this.balance=balance;
    }
deposit(amount:number)
{
    this.balance+=amount;

   console.log (`deposited=${amount} new balance:${this.balance} `)

}

Showbalance()
{
    console.log(`balance: ${this.balance}`)
}

Accounttype()
{
    console.log(`Account type: ${this.accounttype}`)
}
}

const acc=new Bankaccount1("jayaraj",1200,"current")
acc.deposit(1000);
 acc.Showbalance();
 acc.Accounttype();
