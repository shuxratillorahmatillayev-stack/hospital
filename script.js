let doctors = JSON.parse(localStorage.getItem('doctors')) || [];
let patients = JSON.parse(localStorage.getItem('patients')) || [];
let diagnoses = JSON.parse(localStorage.getItem('diagnoses')) || [];

function showPage(pageId){
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  updateLists();
}

function start(){
  showPage('doctors');
}

// Shifokor qo‘shish
function addDoctor(){
  const name = document.getElementById('doctorName').value;
  const spec = document.getElementById('doctorSpec').value;
  if(name && spec){
    doctors.push({name, spec});
    localStorage.setItem('doctors', JSON.stringify(doctors));
    document.getElementById('doctorName').value='';
    document.getElementById('doctorSpec').value='';
    updateLists();
  }
}

// Bemor qo‘shish
function addPatient(){
  const name = document.getElementById('patientName').value;
  const age = document.getElementById('patientAge').value;
  if(name && age){
    patients.push({name, age});
    localStorage.setItem('patients', JSON.stringify(patients));
    document.getElementById('patientName').value='';
    document.getElementById('patientAge').value='';
    updateLists();
  }
}

// Tashxis qo‘shish
function addDiagnosis(){
  const doctor = document.getElementById('selectDoctor').value;
  const patient = document.getElementById('selectPatient').value;
  const diag = document.getElementById('diagnosisText').value;
  if(doctor && patient && diag){
    diagnoses.push({doctor, patient, diag});
    localStorage.setItem('diagnoses', JSON.stringify(diagnoses));
    document.getElementById('diagnosisText').value='';
    updateLists();
  }
}

// Listlarni yangilash
function updateLists(){
  // Shifokorlar
  const doctorList = document.getElementById('doctorList');
  doctorList.innerHTML='';
  doctors.forEach(d => doctorList.innerHTML+=`<li>${d.name} (${d.spec})</li>`);

  // Bemorlar
  const patientList = document.getElementById('patientList');
  patientList.innerHTML='';
  patients.forEach(p => patientList.innerHTML+=`<li>${p.name} (${p.age} yosh)</li>`);

  // Tashxislar
  const diagnosisList = document.getElementById('diagnosisList');
  diagnosisList.innerHTML='';
  diagnoses.forEach(di => diagnosisList.innerHTML+=`<li>${di.patient} - ${di.doctor}: ${di.diag}</li>`);

  // Dashboard
  const stats = document.getElementById('stats');
  stats.innerHTML=`<p>Shifokorlar soni: ${doctors.length}</p>
                   <p>Bemorlar soni: ${patients.length}</p>
                   <p>Tashxislar soni: ${diagnoses.length}</p>`;

  // Select optionlarni yangilash
  const selectDoctor = document.getElementById('selectDoctor');
  selectDoctor.innerHTML='';
  doctors.forEach(d => selectDoctor.innerHTML+=`<option value="${d.name}">${d.name}</option>`);

  const selectPatient = document.getElementById('selectPatient');
  selectPatient.innerHTML='';
  patients.forEach(p => selectPatient.innerHTML+=`<option value="${p.name}">${p.name}</option>`);
}

// Dastur ishga tushganda
updateLists();
