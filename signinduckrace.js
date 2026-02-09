function signinduckrace() {
  const input1 = document.getElementById("fullname");
  const input2 = document.getElementById("username");
  const input3 = document.getElementById("password");
  const FullName = input1.value;
  const UserName = input2.value;
  const PassWord = input3.value;
  if (
    FullName == "Trung Tâm Điểm 10" &&
    UserName == "ttd10" &&
    PassWord == "diem10"
  ) {
    window.location.href = "https://www.duckrace-game.com/";
  }
}
