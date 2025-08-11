var form = document.getElementById('quiz form');
form.onsubmit = function(n) {
    n.preventDefault();
    var question1 = document.querySelector('input[name="question1"):checked');
    var question2 = document.querySelector('input[name="question1"):checked');
    var question3 = document.querySelector('input[name="question1"):checked');
    var question4 = document.querySelector('input[name="question1"):checked');
    var correct answer = {
        question1:"b" 
         question2:"a"
        question3:"b"
        question4:"c"
    }
    console.log("ANSWER OF QUIZ");
    console.log("1. Muamala wa kisheria" + (question1 ? question1.value : "No choose")+ "| correct: Ndoa (b)");
    console.log("2. Mtu mwenye mal=mlaka ya kuozesha" + (question2 ? question2.value : "No choose")+ "| correct: Walii (a)"); 
    console.log("3. Zawadi" + (question3 ? question3.value : "No choose")+ "| correct: Mahari (b)"); 
     console.log("4. Talaka" + (question4 ? question4.value : "No choose")+ "| correct: Talaka (c)");  
}