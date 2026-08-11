document.getElementById('bookingForm').addEventListener('submit', function (e) {

  var fullname = document.getElementById('fullname').value.trim();
  var phone = document.getElementById('phone').value.trim();
  var email = document.getElementById('email').value.trim();
  var age = document.getElementById('age').value.trim();
  var classType = document.getElementById('classType').value;
  var classDate = document.getElementById('classDate').value;
  var timeSlot = document.getElementById('timeSlot').value;
  var experience = document.querySelector('input[name="experience"]:checked');
  var isConfirmed = document.getElementById('confirm').checked;

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var ageNumber = Number(age);
  var today = new Date();
  today.setHours(0, 0, 0, 0);

  if (fullname === '') {
    alert('กรุณากรอกชื่อ-นามสกุล');
  } else if (phone === '') {
    alert('กรุณากรอกหมายเลขโทรศัพท์');
  } else if (email === '' || !emailPattern.test(email)) {
    alert('กรุณากรอก Email ให้ถูกต้อง');
  } else if (age === '' || isNaN(ageNumber) || ageNumber < 15 || ageNumber > 100) {
    alert('กรุณากรอกอายุระหว่าง 15 ถึง 100 ปี');
  } else if (classType === '') {
    alert('กรุณาเลือกคลาสออกกำลังกาย');
  } else if (classDate === '') {
    alert('กรุณาเลือกวันที่ต้องการเข้าเรียน');
  } else if (new Date(classDate) < today) {
    alert('กรุณาเลือกวันที่ปัจจุบันหรือวันที่ในอนาคต');
  } else if (timeSlot === '') {
    alert('กรุณาเลือกช่วงเวลาเข้าเรียน');
  } else if (!experience) {
    alert('กรุณาเลือกระดับประสบการณ์ในการออกกำลังกาย');
  } else if (!isConfirmed) {
    alert('กรุณายืนยันข้อมูลและรับทราบว่าการส่งแบบฟอร์มยังไม่ถือเป็นการยืนยันสิทธิ์เข้าเรียน');
  } else {
    return;
  }

  e.preventDefault();
});