

console.log(" This is to get a string and reverse, and checks if the reversed string is a palindrome")
console.log("\n")
let name1 = "MALAYALAM"
name1 = name1.toLowerCase()
let reversename =""
let lengthOfStr = name1.length

function funString()
{
   for(let i=lengthOfStr-1;i>=0;i--)
   {
    reversename = reversename + name1.charAt(i)
   }
   console.log("Reversed string is: " + reversename)

   if (reversename==name1)
   {
    console.log("Given String " + name1 + " is a PALINDROME") 
   }
   else
   {
    console.log("given String " + name1 + " is NOT a palindrome")
   }
   
}
funString()