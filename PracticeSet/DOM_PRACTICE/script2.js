let acess=document.querySelectorAll(".box");

//*Traditional Method*

// acess[0].innerText="new Text addition in box1";
// acess[1].innerText="new Text addition in box2";
// acess[2].innerText="new Text addition in box3";

//*Using JS methods*

let idx=1;
for(div of acess)
{
    div.innerText=`new unique index ${idx}`;
    idx++;
}
