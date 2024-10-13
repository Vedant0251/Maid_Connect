<?php

$server  = "localhost";
$username = "root";
$password = "";
$dbname  = "mini_project";

$conn = mysqli_connect($server, $username, $password,  $dbname);

if(!$conn)
{
    echo "not connected";
}

// starting the code i.e fetching the form data

$full_name = $_POST['full_name'];
$mobile_number = $_POST['mobile_number'];
$category = $_POST['category'];
$marital_status = $_POST['marital_status'];
$age = $_POST['age'];
$gender = $_POST['gender'];
$religion = $_POST['religion'];
$home_address = $_POST['home_address'];
$education = $_POST['education'];
$work_location = $_POST['work_location'];
$salary = $_POST['salary'];
$work_experience = $_POST['work_experience'];
$aadhar_number = $_POST['aadhar_number'];
$aadhar_card = $_POST['aadhar_card'];
$image = $_POST['image'];
$languages = $_POST['languages'];

$sql ="INSERT INTO `reg`(`full_name`, `mobile_number`, `category`, `marital_status`, `age`, `gender`, `religion`, `home_address`, `education`, `work_location`, `salary`, `work_experience`, `aadhar_number`, `aadhar_card`, `image`, `languages`) VALUES ('$full_name','$mobile_number','$category','$marital_status','$age','$gender','$religion','$home_address','$education','$work_location','$salary','$work_experience','$aadhar_number','$aadhar_card','$image','$languages')";
//Query to join reg and home_address tables
$sql ="SELECT 'reg.full_name', 'reg.mobile_number', 'reg.category', 'reg.marital_status', reg.age, reg.gender, reg.religion, reg.home_address, reg.education,home_address.roomNo,home_address.buildingName,home_address.area,home_address.district,home_address.district,home_address.city,home_address.state,home_address.zipcode, reg.salary, reg.work_experience, reg.aadhar_number, reg.aadhar_card, reg.image, reg.languages) FROM reg JOIN home_address ON reg.form_id= home_address.id;






$result = mysqli_query($conn , $sql) ;

if($result)
{
    echo "data submitted";
}
else
{
    echo "Error";
}


?>