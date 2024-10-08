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

$name = $_POST['name'];
$contact = $_POST['contact'];
$date = $_POST['date'];
$time = $_POST['time'];
$roomNo = $_POST['roomNo'];
$building = $_POST['building'];
$street = $_POST['street'];
$area = $_POST['area'];
$district = $_POST['district'];
$state = $_POST['state'];
$pincode = $_POST['pincode'];
$services = $_POST['services'];

$sql ="INSERT INTO `service`(`name`, `contact`, `date`, `time`, `roomNo`, `building`, `street`, `area`, `district`, `state`, `pincode`, `services`) VALUES ('$name','$contact','$date','$time','$roomNo','$building','$street','$area','$district','$state','$pincode','$services')";

$result = mysqli_query($con , $sql);

if($result)
{
    echo "data submitted";
}
else
{
    echo "Error";
}


?>