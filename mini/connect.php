<?php

$server  = "localhost";
$username = "root";
$password = "";
$dbname  = "mini_project";

$con = mysqli_connect($server, $username, $password, $dbname);

if(!$con)
{
    echo "not connected";
}

// starting the code i.e fetching the form data

$fullName = $_POST['fullName'];
$mobileNumber = $_POST['mobileNumber'];
$category = $_POST['category'];
$maritalStatus = $_POST['maritalStatus'];
$age = $_POST['age'];
$gender = $_POST['gender'];
$religion = $_POST['religion'];
$roomNo = $_POST['roomNo'];
$buildingName =$_POST['buildingName'];
$area =$_POST['area'];
$district =$_POST['district'];
$city =$_POST['city'];
$state =$_POST['state'];
$pinCode =$_POST['pinCode'];
$education = $_POST['education'];
$workLocation = $_POST['workLocation'];
$salary = $_POST['salary'];
$experience = $_POST['experience'];
$aadharNumber = $_POST['aadharNumber'];
$uploadAadhar = $_POST['uploadAadhar'];
$uploadImage = $_POST['uploadImage'];
$languages = $_POST['languages'];

$sql ="INSERT INTO `reg`(`fullName`, `mobileNumber`,`category`, `maritalStatus`, `age`, `gender`, `religion`, `roomNo`, `buildingName`, `area`, `district`, `city`, `state`, `pinCode`, `education`, `workLocation`, `salary`, `experience`, `aadharNumber`, `uploadAadhar`, `uploadImage`, `languages`) VALUES ('$fullName','$mobileNumber','$category','$maritalStatus','$age','$gender','$religion','$roomNo','$buildingName','$area','$district','$city','$state','$pinCode','$education','$workLocation','$salary','$experience','$aadharNumber','$uploadAadhar','$uploadImage','$languages')";

$result = mysqli_query($con , $sql) ;

if($result)
{
    echo "data submitted";
}
else
{
    echo "Error";
}

//Inserting the second table int the reg table
/**$id=1;
$sql="INSERT INTO reg('roomNo','buildingName','area','district','state','city','zipcode')SELECT id FROM home_address";

if(!$con)
{
    echo "Data inserted Successfully";
}
else
{
    "Error";
}
**/
?>