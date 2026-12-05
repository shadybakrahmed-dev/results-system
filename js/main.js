// ===== الخطوة 2: كلاس Student مع الحقول الخاصة (#) =====
class Student {
  // حقول خاصة: لا يمكن الوصول لها من خارج الكلاس مباشرة
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    // نستخدم الـ setters حتى يتم فحص القيم أثناء الإنشاء
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  // دالة مساعدة: تفحص أن القيمة رقم بين 0 و 100 وليست فارغة
  static #checkNumber(value, label) {
    if (value === "" || value === null || value === undefined || isNaN(Number(value))) {
      throw new Error(`حقل ${label} فارغ أو غير صحيح`);
    }
    const num = Number(value);
    if (num < 0 || num > 100) {
      throw new Error(`${label} يجب أن تكون بين 0 و 100`);
    }
    return num;
  }

  get name() { return this.#name; }
  set name(value) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error("اسم الطالب مطلوب");
    }
    this.#name = value.trim();
  }

  get grade1() { return this.#grade1; }
  set grade1(value) { this.#grade1 = Student.#checkNumber(value, "درجة المادة الأولى"); }

  get grade2() { return this.#grade2; }
  set grade2(value) { this.#grade2 = Student.#checkNumber(value, "درجة المادة الثانية"); }

  get grade3() { return this.#grade3; }
  set grade3(value) { this.#grade3 = Student.#checkNumber(value, "درجة المادة الثالثة"); }

  get attendance() { return this.#attendance; }
  set attendance(value) { this.#attendance = Student.#checkNumber(value, "نسبة الحضور"); }

  // متوسط الدرجات الثلاث
  getAverage() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

// ===== الخطوة 3: التفاعل مع الشاشة =====
const studentsList = []; // سلة حفظ الطلاب

// الإمساك بعناصر الصفحة
const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

// زر إضافة طالب
addBtn.onclick = function () {
  errorBox.textContent = ""; // نمسح أي خطأ قديم
  try {
    // لو أي قيمة غلط، الـ setter هيرمي Error وننتقل للـ catch
    const student = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );

    studentsList.push(student);
    showStudents();

    // تفريغ الحقول
    nameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
  } catch (error) {
    // عرض الخطأ على الشاشة وليس في الكونسول
    errorBox.textContent = error.message;
  }
};

// عرض قائمة الطلاب
function showStudents() {
  studentsBox.innerHTML = studentsList
    .map((s) => `<div class="student-item">${escapeHtml(s.name)} - المتوسط: ${s.getAverage().toFixed(2)}</div>`)
    .join("");
}

// حماية بسيطة حتى لا يتحول الاسم المكتوب إلى كود HTML
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ===== الخطوة 4: لجنة الرأفة =====
mercyBtn.onclick = function () {
  errorBox.textContent = "";

  // Filter: الطلاب اللي متوسطهم بين 40 و 49
  // (نقبل حتى 49.99 لأن المتوسط قد يكون بكسور)
  const struggling = studentsList.filter((s) => {
    const avg = s.getAverage();
    return avg >= 40 && avg < 50;
  });

  // Map: نضيف 5 درجات رأفة لكل متوسط
  const newAverages = struggling.map((s) => ({
    name: s.name,
    oldAvg: s.getAverage(),
    newAvg: s.getAverage() + 5,
  }));
