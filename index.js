import fs from "fs/promises";
import fsn from "fs";
import path from "path";

const dirpath = "C:\\Users\\paras\\OneDrive\\Desktop\\projects\\amazon.html";

let file = await fs.readdir(dirpath);

for (const item of file) {
  console.log(item);
  let ext = item.split(".").pop();
  if (["js", "json", "css", "html"].indexOf(ext) === -1 && item.split(".").length > 1) {
    let extDirPath = path.join(dirpath, ext);
    if (!fsn.existsSync(extDirPath)) {
      await fs.mkdir(extDirPath);
    }
    await fs.rename(path.join(dirpath, item), path.join(extDirPath, item));
  }
}
