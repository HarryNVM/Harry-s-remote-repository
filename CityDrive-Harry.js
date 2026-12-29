const readline=require("readline");//Load readline.
const rl=readline.createInterface({//Creat a connection between the user and the terminal. 
    input:process.stdin,//Input means the user can type.    
    output:process.stdout//Output means the program can show text.
});
console.log("\nWelcome to CityDrive Car Rental!");//print out the welcome message
rl.question("How many Small Cars?",function(sm){//ask the number of Small Cars
    rl.question("How many Sedans?",function(sd){//ask the number of Sedans
        rl.question("How many SUVs?",function(suv){//ask the number of SUVs
            rl.question("How many Luxury Cars?",function(lc){//ask the number of Luxury Cars
                rl.question("How many Vans?",function(v){//ask the number of Vans
                    rl.question("\nHow many days do you want to rent?",function(day){//ask the rental days
                        rl.question("Do you want GPS Navigation?(1=Yes,0=No):",function(answer1){//ask whether the customer wants GPS Navigation
                            let gpscost=0;//set gpscost to 0 as no GPS Navigation is selected
                            if(Number(answer1)===1){//if the answer is 1, which means the customer wants GPS Navigation, then the cost of GPS Navigation is 10
                                gpscost=Number(10)
                            }else{//if the answer is 0, which means the customer does not want GPS Navigation, then the cost of GPS Navigation is 0
                                gpscost=Number(0)
                            }
                            rl.question("Do you want Child Seat?(1=Yes,0=No):",function(answer2){//ask the whether the customer wants Child Seat
                                let cscost=0;//set cscost to 0
                                if(Number(answer2)===1){//if the answer is 1, which means the customer wants Child Seat, then the cost of Child Seat is 8
                                    cscost=Number(8)
                                }else{//if the answer is 0, then the cost of Child Seat is 0
                                    cscost=Number(0)
                                }
                                rl.question("\nDo you want Insurance?(1=Yes,0=No):",function(answer3){//ask whether the customer wants Insurance
                                    let iscost=0;//set iscost to 0
                                    if(Number(answer3)===1){//if the answer is 1, which means the customer wants Insurance, then the cost of Insurance is 15
                                        iscost=Number(15)
                                    }else{//if the answer is 0, which means the customer does not want Insurance, then the cost of Insurance is 0
                                        iscost=Number(0)  
                                    }
                                    const price1=Number(sm)*45*day;//calculate the cost of Small Cars
                                    const price2=Number(sd)*60*day;//calculate the cost of Sedans
                                    const price3=Number(suv)*85*day;//calculate the cost of SUVs
                                    const price4=Number(lc)*120*day;//calculate the cost of Luxury Cars
                                    const price5=Number(v)*100*day;//calculate the cost of Vans
                                    const total=price1+price2+price3+price4+price5;//calculate the total cost of all vehicles
                                    let discount=0;//set discount to 0
                                    if (total>=300){//if the total cost is greater or equal to 300, then the discount is 30
                                        discount=Number(30);
                                    }else{//if the total cost is less than 300, then the discount is 0
                                        discount=Number(0);
                                    }
                                    const addition=Number(gpscost)+Number(cscost)+Number(iscost);//calculate the total cost of additional services
                                    const final=Number(total)+Number(addition)-Number(discount);//calculate the final cost
                                    console.log(`\n===== CITYDRIVE RENTAL RECEIPT =====`);//print out the receipt
                                    console.log(`Small Car:${sm} x $${45} x ${day}day(s)=$${price1}`);//print out the cost of Small Cars
                                    console.log(`Sedan:${sd} x $${60} x ${day}day(s)=$${price2}`);//print out the cost of Sedans
                                    console.log(`SUV:${suv} x $${85} x ${day}day(s)=$${price3}`);//print out the cost of SUVs
                                    console.log(`Luxury Car:${lc} x $${120} x ${day}day(s)=$${price4}`);//print out the cost of Luxury Cars
                                    console.log(`Van:${v} x $${100} x ${day}day(s)=$${price5}`);//print out the cost of Vans
                                    console.log(`\nAdditional Services:`);//print out the additional services
                                    console.log(`GPS Navigation:$${gpscost}`);//print out the cost of GPS Navigation
                                    console.log(`Child Seat:$${cscost}`);//print out the cost of Child Seat
                                    console.log(`Insurance:$${iscost}`);//print out the cost of Insurance
                                    console.log("\n------------------------------------");//no meaning, just a line
                                    console.log(`Vehicle rental total:$${total}`);//print out the total cost of all vehicles
                                    console.log(`Additional services:$${addition}`)//print out the total cost of additional services
                                    console.log(`Discount:$${discount}`);//print out the discount
                                    console.log(`Final amount:$${final}`);//print out the final cost
                                    console.log(`------------------------------------`);//no meaning, just a line
                                    function pay(){//create a function pay() to ask the customer to enter the payment amount and then calculate the change
                                        rl.question("\nEnter payment amount:",function(answer4){//ask the customer to enter the payment amount
                                            const payment=Number(answer4);//set payment to the number entered by the customer
                                            if(payment<final){//if the payment is insufficient, then ask the customer to re-enter the payment amount
                                                console.log(`Payment is insufficient. Please enter a valid payment amount.`);//print out the message
                                                pay();//ask the customer to enter the payment amount again
                                                return;//stop the function pay() and return to the previous function
                                            };//if the payment is sufficient, then calculate the change and print out the left receipt
                                                console.log(`Payment received:$${payment}`);//print out the payment amount                                       
                                                const change=Number(payment)-Number(final);//calculate the change
                                                console.log(`\nChange:$${change}`);//print out the change
                                                console.log(`Thank you for choosing CityDrive!`);//print out the thanks message
                                                rl.close();//end the readline interface
                                            })
                                    }
                                    pay();//call the function pay() to start the whole payment process
                                })
                            })
                        })
                    })
                })
            })
        })
    })
})