
// Printing all elements on a new Line
const arr = [10, 12 , -1, 13, 99, 15, 17];
arr.forEach(el=>console.log(el));


// Finding the length of an array manually

const length = arr.reduce(acc=>acc+=1,0);
console.log("Length of the array: ", length)


// Finding the sum of an array
const sum = arr.reduce((acc,el)=>acc+=el,0);
console.log("Sum of array: ",sum)

// Finding the maximum element in an array
let max = -1;
for(let el of arr){
    if(max<el){
        max = el;
    }
}
console.log("MAX: ",max);

// Finding the minimum in an array
let min = Number.MAX_SAFE_INTEGER;
for(let el of arr){
    if(min>el){
        min = el;
    }
}
console.log("MIN", min);

// Finding an element in an array
let Input = [3, 7, 1, 9], target = 1;

let found = false;
let count = 0;
for(let el of Input){
    if(el===target){
        found = true;
        console.log(count);
        break;
    }
    count++;
}
if(!found){
    console.log("-1");
}

// Counting Number of Occurances
Input = [1, 2, 2, 3, 2, 4], target = 2;

let occ = 0;
for(let el of Input){
    if(el===target){
        occ++;
    }
}
console.log("Number of Occurnaces: ", occ);

// Finding duplicates in the array
let duplicate = false;
Input = [1, 2, 3, 2];
for(let i = 0; i<Input.length-1; i++){
    if(Input[i]===Input[i+1]){
        console.log("Duplicate Found");
        duplicate = true;
        break;
    }
}
if(!duplicate){
    console.log("Duplicate Not Found");
}


// Doublining all elements of the array;
Input = [1, 2, 3];
const double = Input.map(num=>num*2);
console.log(double)

// Replace Negative Numbers with Zero
Input = [3, -1, 5, -7, 9, 4 , 22, 14];
for(let i = 0; i<Input.length; i++){
    if(Input[i]<0){
        Input[i] = 0;
    }
}
console.log(Input)

// Filter only Even Numbers
const filter = Input.filter(el=>el%2==0);
console.log("Filtered Elements: ", filter);

// Remove all Occurrances of a target
Input = [1, 2, 3, 2, 4], target = 2;
const filter2 = Input.filter(el=>{
    if(el!==target){
        return el;
    }
})
console.log("Elements Without target",filter2)

// Reverse an array
Input.reverse();
console.log("Reversed Array: ",Input)

let start = 0, end = Input.length-1;
while(start<end){
    [Input[start], Input[end]] = [Input[end], Input[start]];
    start++;
    end--;
}
console.log("Revered again: ",Input)