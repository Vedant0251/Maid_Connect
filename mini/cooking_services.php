<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cooking Services</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <header>
            <div class="profile-icon">
                <a href="index.html#OurServices"><img src="return.png" alt="Return Button"></a>
            </div>
            <div class="profile-icon">
                <img src="woman.png" alt="Profile Icon">
            </div>
        </header>
        
        <main>
            <h2 class="subheading">Choose type of order</h2>
            <h1>Cooking Services</h1>

            <div class="location-section">
                <label for="location">Location?</label>
                <input type="text" id="location" placeholder="Enter your Pincode">
                <label for="Area">Area?</label>
                <input type="text" id="area" placeholder="Enter the Area">
            </div>

            <h2>Choose your service provider</h2>
            <div class="service-providers">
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
                $sql ="SELECT pincode FROM reg";
                $mysqli = new mysqli($server, $username, $password, $dbname);

//$result = mysqli_query($con , $sql) ;
//echo $result;
$result = $mysqli->query("SELECT * FROM reg");

while ($row = $result->fetch_assoc()) {
?><div class="provider-card"><div class="provider-icon">
<img src="<?php echo str_replace('C:xampphtdocs','',$row["uploadAadhar"]); ?>" alt="Provider Icon">
</div><?php
    
    echo $row["fullName"];   echo ' ';
    echo $row["mobile_number"]; echo'';
    echo $row["pincode"];echo '';
    echo $row["category"]; echo '</div>';   
   
}
if($result)
{
 //   echo "data submitted";
}
else
{
    echo "Error";
}

                ?>
                <!-- <div class="provider-card">
                    <div class="provider-icon">
                        <img src="woman2.png" alt="Provider Icon">
                    </div>
                    <div class="provider-info">
                        <p><strong>MRS. XXXXX XXXXX</strong></p>
                        <p>Phone: +91 XXXXX XXXXX</p>
                        <p>Age: XX</p>
                    </div>
                </div>

                <div class="provider-card">
                    <div class="provider-icon">
                        <img src="woman2.png" alt="Provider Icon">
                    </div>
                    <div class="provider-info">
                        <p><strong>MRS. XXXXX XXXXX</strong></p>
                        <p>Phone: +91 XXXXX XXXXX</p>
                        <p>Age: XX</p>
                    </div> -->
                </div>
                <!-- Add more provider cards as needed -->
            </div>
        </main>
    </div>
</body>
</html>
