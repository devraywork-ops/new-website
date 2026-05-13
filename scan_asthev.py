import os

def extract_project_code(target_dir, output_base_name, max_size_mb=25):
    # Folders to ignore to keep the output relevant and clean
    ignore_list = {
        'node_modules', '.git', '__pycache__', '.DS_Store', 
        '.venv', 'dist', 'build', '.next', '.idea', '.vscode'
    }
    
    if not os.path.exists(target_dir):
        print(f"Error: The path '{target_dir}' does not exist.")
        return

    # Convert MB to Bytes
    max_bytes = max_size_mb * 1024 * 1024
    part_number = 1
    
    def get_output_filename(base, num):
        name, ext = os.path.splitext(base)
        return f"{name}_part{num}{ext}"

    current_output_file = get_output_filename(output_base_name, part_number)
    f = open(current_output_file, 'w', encoding='utf-8')
    
    print(f"Starting extraction. Target size: {max_size_mb}MB per file.")
    print(f"Writing to: {current_output_file}")

    try:
        for root, dirs, files in os.walk(target_dir):
            # Skip ignored directories
            dirs[:] = [d for d in dirs if d not in ignore_list]

            for file in files:
                file_path = os.path.join(root, file)
                
                # Basic check to skip large binary files (images, PDFs, etc.) 
                # that shouldn't be in a text-based code export
                if file.lower().endswith(('.png', '.jpg', '.jpeg', '.gif', '.pdf', '.zip', '.exe')):
                    continue

                relative_path = os.path.relpath(file_path, target_dir)
                ext_syntax = file.split('.')[-1] if '.' in file else ""

                # Check if current file size + roughly expected text exceeds limit
                if f.tell() > max_bytes:
                    f.close()
                    part_number += 1
                    current_output_file = get_output_filename(output_base_name, part_number)
                    print(f"File full. Creating: {current_output_file}")
                    f = open(current_output_file, 'w', encoding='utf-8')
                    f.write(f"# Project Code Export (Part {part_number})\n---\n\n")

                # Writing file content
                f.write(f"### File: {file}\n")
                f.write(f"**Project Path:** `{relative_path}`\n\n")
                f.write(f"```{ext_syntax}\n")
                
                try:
                    with open(file_path, 'r', encoding='utf-8', errors='ignore') as code_file:
                        f.write(code_file.read())
                except Exception as e:
                    f.write(f"// Error reading file: {e}")
                
                f.write("\n```\n\n---\n\n")

    finally:
        f.close()
        print(f"\nDone! Generated {part_number} file(s).")

if __name__ == "__main__":
    # Your path
    path_to_scan = r"E:\Local\Downloads\website"
    output_name = "website_project_document.txt"

    # 25MB is the safest limit for processing large codebases in ChatGPT
    extract_project_code(path_to_scan, output_name, max_size_mb=25)