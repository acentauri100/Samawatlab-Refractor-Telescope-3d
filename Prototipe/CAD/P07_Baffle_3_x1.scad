// SamawatLab Refraktor R2. mm. Sekat cahaya liar. Pusat 280 mm dari bibir depan tabung, menuju focuser. Hitamkan tepi bukaan dan kunci posisinya.
difference(){
translate([0,0,0]) cylinder(r=42.775,h=3,$fn=160,center=true);
translate([0,0,0]) cylinder(r=24.2,h=7,$fn=96,center=true);
}