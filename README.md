# Cell count

A quick cell count for the microscope (Neubauer chamber), made for the phone: type the live cells in each large square,
get cells/mL and the volumes to seed each plate, dish or flask, then share or copy the result.

Open `tools/cellcount.html`. Nothing is sent anywhere unless you tap Share or Copy: what is typed stays in this
browser. The page loads nothing from
other sites (system fonts only). Static files: no server, no build step.

The arithmetic: cells/mL = mean count per large square × trypan blue dilution factor × 10⁴. Each mix adds a margin
(+10%) so the last well is full. The page warns (it never stops you) when few cells were counted, when the squares
differ more than 2×, when the suspension is too dilute for the mix, or when there are not enough cells.
