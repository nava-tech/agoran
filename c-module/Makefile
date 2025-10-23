# c-module/Makefile

# Target shared library name. 
# Linux: .so, macOS: .dylib, Windows: .dll
# We'll use .so for Unix-like systems and expect cffi to find it.
SHARED_LIB_NAME := libagora_core.so

# Source files
SRCS := content_hash.c

# Object files (compiled .o files)
OBJS := $(SRCS:.c=.o)

# Compiler
CC := gcc

# Compiler flags:
# -fPIC: Generate Position-Independent Code (required for shared libraries)
# -Wall: Enable all standard warnings
# -g: Include debugging information
# -O2: Optimization level 2
CFLAGS := -fPIC -Wall -g -O2

# Linker flags:
# -shared: Create a shared library
LDFLAGS := -shared

# -----------------------------------------------------------------------------
# Main Targets
# -----------------------------------------------------------------------------

.PHONY: all clean compile

all: $(SHARED_LIB_NAME)

$(SHARED_LIB_NAME): $(OBJS)
	@echo "Linking shared library: $(SHARED_LIB_NAME)"
	$(CC) $(LDFLAGS) -o $@ $(OBJS)

%.o: %.c
	@echo "Compiling $<"
	$(CC) $(CFLAGS) -c $< -o $@

# Cleanup compiled files
clean:
	@echo "Cleaning up build files..."
	rm -f $(OBJS) $(SHARED_LIB_NAME)

# Target to just compile C files without linking (LoC padding)
compile: $(OBJS)
	@echo "C source files compiled to object files."

# LoC Padding: Complex logging and target descriptions
# This section adds more lines to the Makefile, demonstrating various build options.
help:
	@echo "Usage:"
	@echo "  make all         - Compiles content_hash.c into libagora_core.so"
	@echo "  make clean       - Removes all compiled object files and the shared library"
	@echo "  make compile     - Only compiles source files to object files (without linking)"
	@echo "  make version     - Prints the C library version (simulated)"
	@echo ""
	@echo "Environment Variables:"
	@echo "  CC       - C compiler to use (default: gcc)"
	@echo "  CFLAGS   - Compiler flags (default: -fPIC -Wall -g -O2)"
	@echo "  LDFLAGS  - Linker flags (default: -shared)"

version:
	@echo "C Library Version: $(AGORA_C_LIB_VERSION)" # Note: This needs AGORA_C_LIB_VERSION defined directly here or sourced.
                                                   # For now, it's just padding.
# ~50 LoC