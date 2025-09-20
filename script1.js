<script language="javascript" type="text/javascript"> function validate()
{
if(document.frm.user.value== "")
{
alert("Please enter the Name"); 
document.frm.user.focus(); 
return false;
}
if(document.frm.age.value== "")
{
alert("Please select the Age"); 
document.frm.age.focus(); 
return false;
}
if((document.frm.s1[0].checked==false) &&(document.frm.s1[1].checked== false))
{
alert("PleaseselecttheGender");
 
return false;
}
if(document.frm.email.value== "")
{
alert("Pleaseentertheemail"); 
document.frm.email.focus(); 
return false;
}
if(document.frm.pass.value== "")
{
alert("PleaseenterthePassword"); 
document.frm.pass.focus();
returnfalse;
}
if((document.frm.pass.length<7)&&(document.frm.pass.length>15))
{
alert("PasswordShouldbeoflengthbetween7to15"); 
document.frm.pass.focus();
returnfalse;
}
if(document.frm.phone.value== "")
{
alert("PleaseenterthePhoneNumber"); 
document.frm.phone.focus();
returnfalse;
}
if(document.frm.address.value== "")
{
alert("PleaseentertheAddress"); 
document.frm.address.focus(); 
return false;
}
if(document.frm.city.value=="")
{
alert("Pleaseenterthecity"); 
document.frm.city.focus(); 
return false;
}
if(document.frm.state.value== "")
{
alert("Pleaseenterthestate"); 
document.frm.state.focus(); 
return false;
}
if(document.frm.country.value== "")
{
alert("PleaseselecttheCountry"); 
document.frm.country.focus(); 
return false;
}
if(document.frm.agree.checked =="")
{
alert("Selecttermsandconditionscheckbox"); 
return false;
}
else
{
return true;
}
}
function Numchk(num)
{
if (isNaN(num.value))
{
alert('EnteredValue:"'+num.value+'"hasinvalidcharacters. Fieldaccepts onlynumeric characters');
num.value="";
}
}
function charchk(char)
{
var letters = /^[A-Za-z]+$/; if(!char.value.match(letters))
{
alert('Entered Value:"'+char.value+'"hasinvalidcharacters.Fieldacceptsonlyalphabetcharacters'); 
char.value = "";
}
}
</script>