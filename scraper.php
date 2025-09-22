<?php
$bestaande_items=json_decode(file_get_contents("items.json"),true);
$nieuwe_spellen=[];
$nieuwe_items=[];
for($paginanummer=1;$paginanummer<=6;$paginanummer++){
    $site="https://www.wehkamp.nl/spelletjes/?sortering=titel&pagina=".$paginanummer;
    $curl=curl_init($site);
    curl_setopt($curl,CURLOPT_RETURNTRANSFER,TRUE);
    curl_setopt($curl,CURLOPT_USERAGENT,"Mozilla/5.0 (Windows; U; Windows NT 5.1; en-US; rv:1.8.1.13) Gecko/20080311 Firefox/2.0.0.13");
    $data=curl_exec($curl);
    if(!empty($curl)) {
        $pagina=new DOMDocument;
        libxml_use_internal_errors(true);
        $pagina->loadHTML($data);    
        $counter=0;
     
        foreach($pagina->getElementsByTagName("div") as $div){
            $itemnaam="";
            if(strpos($div->getAttribute("class"),"UI_ProductTile_tile")!==false){
                $itemlink=$div->getElementsByTagName("a")->item(0)->getAttribute("href");
                $itemplaatje=$div->getElementsByTagName("img")->item(0)->getAttribute("src");
                foreach($div->getElementsByTagName("h3") as $h3){
                    $itemnaam.=$h3->nodeValue." ";
                }
                $nieuwe_items[]=$itemnaam;
                if(!in_array($itemnaam,$bestaande_items)){
                    $nieuwe_spellen[]=array($itemlink,$itemplaatje,$itemnaam);
                }
            }    
        }
      
    }
}

if(count($nieuwe_spellen)>0){
    $ontvangers="maikel.putman@gmail.com";
	$mailheaders="From:Boardgames.nu - Wehkamp scraper <info@boardgames.nu>"; 
	$mailheaders.="\r\nReply-to:info@boardgames.nu";
	$mailheaders.="\r\nMIME-Version:1.0";
	$mailheaders.="\r\nContent-Type:text/html;charset=UTF-8";
	$mail="<html><body>";
		$mail.="<table style=\"max-width:600px;border:1px solid #000;\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\">\n ";
			$mail.="<tr><td valign=\"top\" align=\"left\" style=\"padding:10px;\"><strong>Nieuwe spellen</strong></td><td valign=\"top\" align=\"left\" style=\"padding:10px;\">";
                foreach($nieuwe_spellen as $nieuw_spel){
                    $mail.="<a href=\"".$nieuw_spel[0]."\" target=\"_blank\" style=\"margin-bottom:10px;display:block;\"><img src=\"".$nieuw_spel[1]."\" style=\"width:200px;height:auto;display:block;margin-bottom:5px;\">".$nieuw_spel[2]."</a>";  
                }
            $mail.="</td></tr>\n ";
		$mail.="</table>\n ";
	$mail.="</body></html>\n";	
	$onderwerp="Nieuwe spellen toegevoegd, snel nu ze nog warm zijn :)";		
    mail($ontvangers,"=?utf-8?B?".base64_encode($onderwerp)."?=",$mail,$mailheaders,"-finfo@boardgames.nu");
}

$json_bestand=fopen("items.json","w");
fwrite($json_bestand,json_encode($nieuwe_items));
fclose($json_bestand);   

?>