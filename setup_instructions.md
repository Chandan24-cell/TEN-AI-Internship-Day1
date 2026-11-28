# Conda and JupyterLab Setup Instructions

## 1. Objective
Install Conda, create an isolated Python environment,
install JupyterLab and verify the Python kernel.

## 2. System Information
- Operating System: macOS
- Architecture: Apple Silicon (ARM64)
- Conda Version: 26.5.3
- Python Version: 3.11.18
- JupyterLab Version: 4.6.6

## 3. Installation Steps

### Step 1: Verify Conda
conda --version

### Step 2: Create Environment
conda create -n ten-ai-day1 python=3.11 -y

### Step 3: Activate Environment
conda activate ten-ai-day1

### Step 4: Install JupyterLab
python -m pip install jupyterlab ipykernel

### Step 5: Register Jupyter Kernel
python -m ipykernel install --user --name ten-ai-day1 --display-name "Python (ten-ai-day1)"

### Step 6: Verify JupyterLab
jupyter lab --version

### Step 7: Launch JupyterLab
jupyter lab

## 4. Python Verification Program

import sys

print("TEN AI Internship - Day 1")
print("Python Version:", sys.version)
print("Python Executable:", sys.executable)
print("Environment Setup: Successful")

## 5. Result
Conda environment was successfully created and activated.
JupyterLab was installed and launched successfully.
The Python verification program executed successfully.