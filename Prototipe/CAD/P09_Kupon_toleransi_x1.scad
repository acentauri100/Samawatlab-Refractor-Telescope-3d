// SamawatLab Refraktor R2. mm. Uji ukuran luar dengan jangka sorong. Cek barrel Ø31,75 di lubang Ø32,2 serta pilot dan baut Ø2,5, 3,3, 3,5 dan 4,5 mm.
difference(){
translate([0,0,0]) cube([96,66,5],center=true);
translate([-14,0,0]) cylinder(r=16.1,h=9,$fn=96,center=true);
translate([30,-20.25,0]) cylinder(r=1.25,h=9,$fn=36,center=true);
translate([30,-6.75,0]) cylinder(r=1.65,h=9,$fn=36,center=true);
translate([30,6.75,0]) cylinder(r=1.75,h=9,$fn=36,center=true);
translate([30,20.25,0]) cylinder(r=2.25,h=9,$fn=36,center=true);
}