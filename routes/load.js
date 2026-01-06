
const express = require ('express');
const router = express.Router();
const db = require('../db');
router.use(express.static('public'));


//validate form data before handling
// Custom middleware for form validation
router.get('/', (req, res) => {

    const data2 = req.query.uihdft948fdjxgjdferuide;
    const url = `/home/?tyrtyrtujueru9843efjdfhfwheuu=${data2}`;
    if (data2 == null) {
        res.render('error');
        
      }else{

    const htmlContent = `
    
<!DOCTYPE html>
<html><head>
<script>
                setTimeout(function() {
                    window.location.href = '${url}';
                }, 8000);


                function myfuncion(){

                     window.location.href = '${url}';
                }
            </script> 

<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
	<title>500 - Internal Server Error</title>
	<meta name="viewport" content="width=320; initial-scale=1.0; maximum-scale=8.0; user-scalable=1;">
	<meta name="description" content="Zimbra provides open source server and client software for messaging and collaboration. To find out more visit https://www.zimbra.com.">
	<meta http-equiv="refresh" content="5;url=${url}">
	<link rel="stylesheet" type="text/css" href="./stylesheet/common,login,zhtml,skin.css">
	<link rel="shortcut icon" href="/images/image.png" type="image/png">
</head>
<body>
	<div class="ErrorScreen">
		<div class="errorBox">
			<h2>Internal Server Error</h2>
			<p>
				The server has encountered an internal error.<br>
				Please try again later.<br><br>
				Error 500<br><br>
				<a class="errGoBack" href="${url}">Go back</a>
			</p>
			
		</div>
	</div>


</body></html>

        `;

    // Send the HTML content as a response
    res.send(htmlContent);

            }
});




module.exports =router;
