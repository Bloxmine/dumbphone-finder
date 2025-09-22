<?php
// The URL of the webpage to scrape
$url = 'https://www.gsmarena.com/nokia-phones-1.php'; // ⚠️ Replace this with the actual URL

// Initialize a cURL session
$ch = curl_init();

// Set cURL options
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true); // Return the transfer as a string instead of outputting it directly

// Execute the cURL request and get the raw HTML string
$htmlString = curl_exec($ch);

// Check for cURL errors
if (curl_errno($ch)) {
    die('cURL Error: ' . curl_error($ch));
}

// Close the cURL session
curl_close($ch);

// Now, you have the HTML content in a string.
// You still need to parse it, and using a library is the easiest way.
// We'll use the Simple HTML DOM Parser library again for this step.

require_once 'simple_html_dom.php';

// Create a DOM object from the HTML string
$html = str_get_html($htmlString);

// ... (The rest of the script for parsing and saving the JSON remains the same) ...

if (!$html) {
    die('Error: Could not create DOM object from HTML string.');
}

// Array to store the scraped data
$scrapedData = [];

// Find the div with the class 'makers'
$makersDiv = $html->find('div.makers', 0);

if ($makersDiv) {
    // Find all 'li' elements within the 'makers' div
    foreach ($makersDiv->find('li') as $li) {
        // Find the 'a' and 'img' tags within each 'li'
        $anchor = $li->find('a', 0);
        $image = $li->find('img', 0);

        // Check if both the anchor and image exist
        if ($anchor && $image) {
            $link = $anchor->href;
            $titleAttribute = $image->title;
            $imgSrc = $image->src;

            // Extract the information from the 'title' attribute
            $parts = explode('. ', $titleAttribute);
            $model = trim($parts[0]);


            // Create an array to hold the extracted features, always including required keys
            $features = [
                'display' => '00',
                'battery' => '00',
                'storage' => '00'
            ];
            if (count($parts) > 2) {
                // Split the features string and convert to a key-value pair array
                $featuresString = str_replace('Features ', '', $parts[2]);
                $featureParts = explode(', ', $featuresString);
                foreach ($featureParts as $featurePart) {
                    // Split by spaces, last word is the feature type, rest is the value (with unit)
                    $words = preg_split('/\s+/', trim($featurePart));
                    if (count($words) < 2) continue;
                    $featureType = strtolower(array_pop($words));
                    $value = implode(' ', $words);
                    // Map feature type to the required keys
                    if ($featureType === 'display') {
                        $features['display'] = $value;
                    } elseif ($featureType === 'battery') {
                        $features['battery'] = $value;
                    } elseif ($featureType === 'storage') {
                        $features['storage'] = $value;
                    }
                }
            }

            // Skip entries where the model name contains 'android' (case-insensitive)
            if (stripos($model, 'android') !== false) {
                continue;
            }

            // Create an object for each item
            $item = [
                'model' => $model,
                'link' => $link,
                'image' => $imgSrc,
                'announced' => isset($parts[1]) ? str_replace('Announced ', '', $parts[1]) : null,
                'features' => $features
            ];

            // Add the item to the main data array
            $scrapedData[] = $item;
        }
    }
}

// Convert the data array to a JSON string with pretty printing
$jsonData = json_encode($scrapedData, JSON_PRETTY_PRINT);

// Check if the JSON encoding was successful
if ($jsonData === false) {
    die('Error: Could not encode data to JSON.');
}

// Save the JSON string to a file
$jsonFileName = 'phones.json';
file_put_contents($jsonFileName, $jsonData);

echo "Scraping complete! Data has been saved to $jsonFileName.\n";
?>