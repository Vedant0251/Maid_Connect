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

$categorypost = $_POST['category'];
$category='';
foreach ($categorypost as $key => $value) {
    $category.= $value . ',';
}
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
$uploads_dir = __DIR__ . '/uploads/';

$uploadAadhar = $uploads_dir . basename($_FILES['uploadAadhar']['name']);
if (move_uploaded_file($_FILES['uploadAadhar']['tmp_name'], $uploadAadhar)) {
    echo "File is valid, and was successfully uploaded.\n";
} else {
    echo "Possible file upload attack!\n";
}

$uploadImage = $uploads_dir . basename($_FILES['uploadImage']['name']);
if (move_uploaded_file($_FILES['uploadImage']['tmp_name'], $uploadImage)) {
    echo "File is valid, and was successfully uploaded.\n";
} else {
    echo "Possible file upload attack!\n";
}
//$uploadAadhar = $_FILES['uploadAadhar'];
//$uploadImage = $_POST['uploadImage'];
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