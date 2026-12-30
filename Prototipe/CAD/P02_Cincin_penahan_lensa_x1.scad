// SamawatLab Refraktor R2. mm. Enam lubang Ø3,5. Beri pelapis lunak di sisi lensa. Hindari menekan kaca atau mengubah celah kedua elemen.
difference(){
translate([0,0,0]) cylinder(r=52,h=5,$fn=160,center=true);
translate([0,0,0]) cylinder(r=40,h=9,$fn=96,center=true);
translate([40.70319397786862,23.499999999999996,0]) cylinder(r=1.75,h=8,$fn=36,center=true);
translate([2.87791997799628e-15,47,0]) cylinder(r=1.75,h=8,$fn=36,center=true);
translate([-40.70319397786862,23.499999999999996,0]) cylinder(r=1.75,h=8,$fn=36,center=true);
translate([-40.703193977868615,-23.500000000000004,0]) cylinder(r=1.75,h=8,$fn=36,center=true);
translate([-8.633759933988839e-15,-47,0]) cylinder(r=1.75,h=8,$fn=36,center=true);
translate([40.7031939778686,-23.50000000000002,0]) cylinder(r=1.75,h=8,$fn=36,center=true);
}