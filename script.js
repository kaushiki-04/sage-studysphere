let selectedBatch = "";
let selectedYear = "";
let selectedSession = "";


/* Reusable UI */
function wrap(title, content){
    return `
        <h3>${title}</h3>
        <div class="btn-group">
            ${content}
        </div>
    `;    
}

/* STEP 1: Batch */
function showYear(batch){
    selectedBatch = batch;

    const years = `
        <button onclick="showSession(1)">1st Year</button>
        <button onclick="showSession(2)">2nd Year</button>
        <button onclick="showSession(3)">3rd Year</button>
        <button onclick="showSession(4)">4th Year</button>
    `;

    document.getElementById("semesterBox").innerHTML =
        wrap(`Select Session Year (${batch})`, years);

    document.getElementById("subjectBox").innerHTML = "";
    document.getElementById("pdfOptions").innerHTML = "";
}

/* STEP 2: Session */
function showSession(year){
    selectedYear = year;

    const session = `
        <button onclick="showSubjects('autumn')">Autumn Session</button>
        <button onclick="showSubjects('spring')">Spring Session</button>
    `;

    document.getElementById("subjectBox").innerHTML =
        wrap(`Select Session(${year})`, session);

    document.getElementById("pdf").innerHTML = "";
}

/* STEP 3: Subjects */
function showSubjects(session){
    selectedSession = session;

    let subjects = "";

    /* ===== NEP (2025-26) ===== */
    if(selectedBatch === "2025-26" && selectedYear == 1 && selectedSession === "autumn"){
        subjects = `
            <button onclick="showPDF('maths')">Maths</button>
            <button onclick="showPDF('physics')">physics</button>
            <button onclick="showPDF('bce')">BCE</button>
            <button onclick="showPDF('dt')">Design Thinking</button>
        `;
    }

    else if(selectedBatch === "2025-26" && selectedYear == 1 && selectedSession === "spring"){
        subjects = `
            <button onclick="showPDF('maths2')">Maths2</button>
            <button onclick="showPDF('coa')">Computer Architecture</button>
            <button onclick="showPDF('de')">Digital Electronics</button>
        `;
    }
    else if(selectedBatch === "2025-26" && selectedYear == 2 && selectedSession === "autumn"){
        subjects = `
              <button onclick="showPDF('dbms')">DBMS</button>
            <button onclick="showPDF('dsa')">DSA</button>
            <button onclick="showPDF('ds')">Discrete structures</button>
             <button onclick="showPDF('semp')">SEPM</button>
        `;
    }

   else if(selectedBatch === "2025-26" && selectedYear == 2 && selectedSession === "spring"){
        subjects = `
      <button onclick="showPDF('P&S')">Probability & Statistics</button>
            <button onclick="showPDF('cn')">Computer Networks</button>
            <button onclick="showPDF('ai')">Artificial Intelligence</button>
            <button onclick="showPDF('ada')">Analysis and Design of Algorithms </button>
            <button onclick="showPDF('os')">Operating System</button>
           
        `;
    }
     else if(selectedBatch === "2025-26" && selectedYear == 3 && selectedSession === "autumn"){
        subjects = `
            <button onclick="showPDF('eit')">Entrepreneurship for Information Technology</button>
            <button onclick="showPDF('toc')">Theory of Computation </button>
            <button onclick="showPDF('cc')">Cloud Computing </button>
        `;
    }

else if(selectedBatch === "2025-26" && selectedYear == 3 && selectedSession === "spring"){
        subjects = `
            <button onclick="showPDF('stqa')">Softwate Testing & Quality Assurance </button>
            <button onclick="showPDF('cs')">Compiler Design </button>
            <button onclick="showPDF('cs')">Cyber Security </button>
            <button onclick="showPDF('asd')">Agile Software Development & DevOps </button>
        `;
    }
     else if(selectedBatch === "2025-26" && selectedYear == 4 && selectedSession === "autumn"){
        subjects = `
            <button onclick="showPDF('nlp')">Natural Language Processing </button>
            <button onclick="showPDF('wmc')">Wireless & Mobile Computing </button>
            <button onclick="showPDF('ci')">Computational Intelligence  </button>
        `;
    }


    /* ===== OTHER BATCH ===== */
    else if(selectedBatch === "2024-25" && selectedYear == 1 && selectedSession==="autumn"){
        subjects = `
            <button onclick="showPDF('evs')">Environmental Studies</button>
            <button onclick="showPDF('maths1')">Engineering Maths-I</button>
            <button onclick="showPDF('engphy')">Engineering Physics</button>
            <button onclick="showPDF('drawing')">Engineering Drawing</button>
        `;
    }
    else if(selectedBatch === "2024-25" && selectedYear == 1 && selectedSession === "spring"){
        subjects = `
            <button onclick="showPDF('ed')">Entrepreneurship Development</button>
            <button onclick="showPDF('beee')">Basic Electrical & Electronics</button>
            <button onclick="showPDF('bmce')">Basic Mechanical & Civil</button>
            <button onclick="showPDF('maths2')">Engineering Maths-II</button>
        `;
    }
 else if(selectedBatch === "2024-25" && selectedYear == 2 && selectedSession==="autumn"){
        subjects = `
           <button onclick="showPDF('discretestru')">Discrete Structures</button>
            <button onclick="showPDF('dbms')">DBMS</button>
            <button onclick="showPDF('ppl')">Principles of Programming Languages</button>    
            <button onclick="showPDF('softwareeng')">Software Engineering</button>
            <button onclick="showPDF('dsa')">DSA</button>

        `;
    } 
        else if(selectedBatch === "2024-25" && selectedYear == 2 && selectedSession === "spring"){
        subjects = `
            <button onclick="showPDF('probability')">Probability & Statistics</button>
            <button onclick="showPDF('cn')">Computer Networks</button>
            <button onclick="showPDF('ai')">AI</button>
            <button onclick="showPDF('designalg')">Analysis & Design</button>
            <button onclick="showPDF('os')">Operating System</button>
            `
    }
       else if(selectedBatch === "2024-25" && selectedYear == 3 && selectedSession==="autumn"){
        subjects = `
            
            <button onclick="showPDF('it')">Entrepreneurship</button>
            <button onclick="showPDF('toc')">TOC</button>
            <button onclick="showPDF('cc')">Cloud Computing</button>
        `;
    }

     else if(selectedBatch === "2024-25" && selectedYear == 3 && selectedSession === "spring"){
        subjects = `
            <button onclick="showPDF('stqa')">STQA</button>
            <button onclick="showPDF('cd')">Compiler Design</button>
            <button onclick="showPDF('devops')">DevOps</button>
            <button onclick="showPDF('cs')">Cyber Security</button>
        `;
    }

     else if(selectedBatch === "2024-25" && selectedYear == 4 && selectedSession==="autumn"){
        subjects = `
            <button onclick="showPDF('nlp')">NLP</button>
            <button onclick="showPDF('wmc')">Wireless & Mobile Computing</button>
            <button onclick="showPDF('ci')">Computational Intelligence</button>
        `;
    }

else{
   subjects = `
    <p>No subjects available yet.</p>
`;
}
    document.getElementById("pdfOptions").innerHTML =
        wrap(`Select Subject (${session})`, subjects);
        
}

/* STEP 4: PDF  */
function showPDF(subject){
    const options = `
        <button onclick="openPDF('${subject}${selectedBatch}main.pdf')">View Main Paper📄</button>
        
    `;

    document.getElementById("pdfOptions").innerHTML =
        wrap(`Select Paper Type (${subject})`, options);

}
/* STEP 5: Open PDF */
function openPDF(file){
    window.open(file, "_blank");
}
