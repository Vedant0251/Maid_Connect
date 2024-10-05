<?php

$server  = "localhost";
$username = "root";
$password = "";
$dbname  = "mini_project";

$con = mqsqli_connect($server,  $username, $password,  $dbname);

if(!$con)
{
    echo "not connected";
}

// starting the code i.e fetching the form data

$full_name = $_POST['full_name'];
$mobile_number = $_POST['mobile_number'];
$category = $_POST['category'];
$marital-status = $_POST['marital_status'];
$age = $_POST['age'];
$gender = $_POST['gender'];
$religion = $_POST['religion'];
$home-address = $_POST['home_address'];
$education = $_POST['education'];
$work-location = $_POST['work_location'];
$salary = $_POST['salary'];
$work-experience = $_POST['work_experience'];
$aadhar-number = $_POST['aadhar_number'];
$aadhar-card = $_POST['aadhar_card'];
$image = $_POST['image'];
$languages = $_POST['languages'];

$sql ="INSERT INTO `reg`(`full_name`, `mobile_number`, `category`, `marital_status`, `age`, `gender`, `religion`, `home_address`, `education`, `work_location`, `salary`, `work_experience`, `aadhar_number`, `aadhar_card`, `image`, `languages`) VALUES ('$full_name','$mobile_number','$category','$marital_status','$age','$gender','$religion','$home_address','$education','$work_location','$salary','$work_experience','$aadhar_number','$aadhar_card','$image','$languages')";

$result = mysqli_query($con , $sql) ;

if($result)
{
    echo "data submitted";
}
else
{
    echo "Error";
}


?>