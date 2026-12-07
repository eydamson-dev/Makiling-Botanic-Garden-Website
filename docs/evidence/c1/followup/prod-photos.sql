-- C1 follow-up: gives the production plants the new photos (run after the deploy that ships the files)
begin;
delete from species_photos where species_id=(select id from species where common_name=$q$Philippine Tree Fern$q$);
insert into species_photos (species_id,path,alt,position) select id,$q$/images/plants/philippine-tree-fern-1.webp$q$,$q$Philippine Tree Fern: a tree fern beside a road, with a wide crown of fronds$q$,0 from species where common_name=$q$Philippine Tree Fern$q$;
insert into species_photos (species_id,path,alt,position) select id,$q$/images/plants/philippine-tree-fern-2.webp$q$,$q$Philippine Tree Fern: a tree fern in the forest understorey$q$,1 from species where common_name=$q$Philippine Tree Fern$q$;
update species set plant_references=$q$https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:17531700-1
https://www.stuartxchange.org/PakongBuwaya.html
https://www.philippineplants.org/Families/Cyatheaceae.html
Photo: bencostamagna (iNaturalist), CC BY 4.0 — https://www.inaturalist.org/observations/324499312
Photo: jeanpaulboerekamps (iNaturalist), CC0 — https://www.inaturalist.org/observations/72426097$q$ where common_name=$q$Philippine Tree Fern$q$;
delete from species_photos where species_id=(select id from species where common_name=$q$Apitong$q$);
insert into species_photos (species_id,path,alt,position) select id,$q$/images/plants/apitong-1.webp$q$,$q$Apitong: a fallen pink flower held in the hand$q$,0 from species where common_name=$q$Apitong$q$;
insert into species_photos (species_id,path,alt,position) select id,$q$/images/plants/apitong-2.webp$q$,$q$Apitong: a winged fruit on the ground$q$,1 from species where common_name=$q$Apitong$q$;
update species set plant_references=$q$https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:320683-1
https://www.stuartxchange.org/Apitong.html
https://en.wikipedia.org/wiki/Dipterocarpus_grandiflorus
Photo: amkamal12 (iNaturalist), CC BY 4.0 — https://www.inaturalist.org/observations/74020673
Photo: pjeganathan (iNaturalist), CC BY 4.0 — https://www.inaturalist.org/observations/347467916$q$ where common_name=$q$Apitong$q$;
commit;

