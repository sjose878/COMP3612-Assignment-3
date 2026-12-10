<h1>Overview</h1>
<p>This is my COMP3612 assignment where I made an API that queries data from three separate JSON files containing painting, artist, and gallery data. The API returns queried data in JSON format.</p>

<h1>Built with</h1>
<strong>Node</strong><span> - JavaScript runtime</span><br>
<strong>Express</strong><span> - Routing</span><br>
<strong>Render</strong><span> - Deployment - </span><a href="https://comp3612-assignment-3-node-api.onrender.com">https://comp3612-assignment-3-node-api.onrender.com</a>

<h1>API Endpoints</h1>
<table>
  <thead>
    <tr>
      <th>API Endpoint</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>/api/paintings</td>
      <td>Get all paintings</td>
    </tr>
    <tr>
      <td>/api/painting/<b>id</b></td>
      <td>Get all paintings with specified painting id</td>
    </tr>
    <tr>
      <td>/api/painting/gallery/<b>id</b></td>
      <td>Get all paintings with specified gallery id</td>
    </tr>
    <tr>
      <td>/api/painting/artist/<b>id</b></td>
      <td>Get all paintings with specified artist id</td>
    </tr>
    <tr>
      <td>/api/painting/year/<b>min</b>/<b>max</b></td>
      <td>Get all paintings whose yearOfWork is between min and max values provided</td>
    </tr>
    <tr>
      <td>/api/painting/title/<b>text</b></td>
      <td>Get all paintings whose title includes the provided text</td>
    </tr>
    <tr>
      <td>/api/painting/color/<b>name</b></td>
      <td>Get all paintings whose dominant colors contains the name of the color provided</td>
    </tr>
    <tr>
      <td>/api/artists</td>
      <td>Get all artists</td>
    </tr>
    <tr>
      <td>/api/artists/<b>country</b></td>
      <td>Get all artists from the country provided</td>
    </tr>
    <tr>
      <td>/api/galleries</td>
      <td>Get all galleries</td>
    </tr>
    <tr>
      <td>/api/galleries/<b>country</b></td>
      <td>Get all galleries from the country provided</td>
    </tr>
  </tbody>
</table>

<h1>Test Links</h1>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/paintings">/api/paintings</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/433">/api/painting/433</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/43374534856">/api/painting/43374534856</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/gallery/7">/api/painting/gallery/7</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/gallery/43374534856">/api/painting/gallery/43374534856</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/artist/106">/api/painting/artist/106</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/artist/43374534856">/api/painting/artist/43374534856</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/year/1850/1900">/api/painting/year/1850/1900</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/year/2200/2400">/api/painting/year/2200/2400</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/title/self">/api/painting/title/self</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/title/dfjkghdfkgh">/api/painting/title/dfjkghdfkgh</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/color/NAPA">/api/painting/color/NAPA</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/color/coffee%20bean">/api/painting/color/coffee%20bean</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/painting/color/kcvhvxchbkcj">/api/painting/color/kcvhvxchbkcj</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/artists">/api/artists</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/artists/Netherlands">/api/artists/Netherlands</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/artists/sdfjjsdf">/api/artists/sdfjjsdf</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/galleries">/api/galleries</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/galleries/france">/api/galleries/france</a><br>
<a href="https://comp3612-assignment-3-node-api.onrender.com/api/galleries/kcvhvxchbkcj">/api/galleries/kcvhvxchbkcj</a>
