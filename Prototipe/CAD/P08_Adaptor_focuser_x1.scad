// SamawatLab Refraktor R2. mm. Tabung masuk 25 mm, flensa 10 mm. Empat pilot Ø3,3 pada PCD 58,75 untuk tap M4. Cocokkan gambar flensa focuser aktual sebelum dicetak.
difference(){
translate([0,0,7.5]) cylinder(r=50,h=35,$fn=160,center=true);
translate([0,0,13.5]) cylinder(r=45.225,h=27,$fn=160,center=true);
translate([0,0,0]) cylinder(r=20.875,h=40,$fn=96,center=true);
translate([20.771261697354834,20.77126169735483,-5]) cylinder(r=1.65,h=14,$fn=36,center=true);
translate([-20.77126169735483,20.771261697354834,-5]) cylinder(r=1.65,h=14,$fn=36,center=true);
translate([-20.771261697354838,-20.77126169735483,-5]) cylinder(r=1.65,h=14,$fn=36,center=true);
translate([20.771261697354827,-20.771261697354838,-5]) cylinder(r=1.65,h=14,$fn=36,center=true);
translate([2.9085361479749637e-15,47.5,12]) rotate([0,90,90]) translate([0,0,0]) cylinder(r=1.75,h=13,$fn=36,center=true);
translate([-41.13620667976083,-23.750000000000004,12]) rotate([0,90,210]) translate([0,0,0]) cylinder(r=1.75,h=13,$fn=36,center=true);
translate([41.136206679760825,-23.75000000000002,12]) rotate([0,90,330]) translate([0,0,0]) cylinder(r=1.75,h=13,$fn=36,center=true);
}