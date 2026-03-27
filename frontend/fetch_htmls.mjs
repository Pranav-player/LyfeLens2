import fs from 'fs';

const urls = [
  { url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzRjNTFjNDZiMDAyMzRhYWNiMmNlMjI3ODFiODE5ZDQ4EgoSBhC0kenGGRgBkgEkCgpwcm9qZWN0X2lkEhZCFDE1MDc5OTk3ODEyNTkwNTMwMjEw&filename=&opi=89354086", name: "home_refined.html" },
  { url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2I5NmUwYzJlNzdlZjQxZmU5ZGYxYTBkZTMzOThkOWM3EgoSBhC0kenGGRgBkgEkCgpwcm9qZWN0X2lkEhZCFDE1MDc5OTk3ODEyNTkwNTMwMjEw&filename=&opi=89354086", name: "quick_onboarding.html" },
  { url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2MwODI3YTQwMzE3YjQyYzE5ZTI5YThiMTA4NDRlNmJkEgoSBhC0kenGGRgBkgEkCgpwcm9qZWN0X2lkEhZCFDE1MDc5OTk3ODEyNTkwNTMwMjEw&filename=&opi=89354086", name: "emergency_alert.html" },
  { url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2I3YWU2ZjVlMmQwNzRiZGJiNDAyYmVjM2JlMWZkNTlhEgoSBhC0kenGGRgBkgEkCgpwcm9qZWN0X2lkEhZCFDE1MDc5OTk3ODEyNTkwNTMwMjEw&filename=&opi=89354086", name: "step_guidance.html" },
  { url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzhjYmUyMzZiOTMxNTRlMzViMjE0MjQyODgxMDI4MjI0EgoSBhC0kenGGRgBkgEkCgpwcm9qZWN0X2lkEhZCFDE1MDc5OTk3ODEyNTkwNTMwMjEw&filename=&opi=89354086", name: "ar_camera.html" }
];

if (!fs.existsSync('html_references')) {
    fs.mkdirSync('html_references');
}

async function download() {
  for (const item of urls) {
    try {
        const res = await fetch(item.url);
        const text = await res.text();
        fs.writeFileSync(`html_references/${item.name}`, text);
        console.log(`Downloaded ${item.name}`);
    } catch(e) {
        console.error("Failed", item.name, e);
    }
  }
}

download();
