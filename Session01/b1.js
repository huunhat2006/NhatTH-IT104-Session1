for (let i = 0; i <= 5; i++) {
    console.log("Trong vong lap i =", i);
}

try {
    console.log("Ngoai vong lap i =", i); 
} catch (error) {
    console.log("loi:", error.message);
    
}