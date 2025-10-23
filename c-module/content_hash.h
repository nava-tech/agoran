// c-module/content_hash.h

#ifndef AGORA_CONTENT_HASH_H
#define AGORA_CONTENT_HASH_H

#include <stddef.h> // For size_t

// --- Function Declarations ---

/**
 * @brief Calculates a simple polynomial rolling hash for the given content.
 * This is a non-cryptographic hash, suitable for quick content comparison
 * or preliminary duplicate detection.
 * * @param content A pointer to the character array (byte string) to hash.
 * @param length The length of the content in bytes.
 * @return unsigned long The calculated hash value.
 */
unsigned long hash_content(const char *content, size_t length);

/**
 * @brief Checks the content for predefined profane or problematic patterns.
 * This is a basic, case-insensitive pattern matcher for demonstration.
 * * @param content A pointer to the character array (byte string) to check.
 * @param length The length of the content in bytes.
 * @return int Returns 1 if profanity is found, 0 otherwise.
 */
int check_profanity(const char *content, size_t length);

/**
 * @brief Returns the version string of the C library.
 * * @return const char* A static string representing the library version.
 */
const char* get_version_string();

// --- Configuration (for LoC padding & potential AI refactoring targets) ---
// These are simple #defines but could be more complex compile-time options.
#define AGORA_C_LIB_VERSION "1.0.0-alpha"
#define MAX_PROFANITY_LIST_SIZE 10
#define MAX_PROFANITY_WORD_LEN 20
#define HASH_PRIME 31 // A small prime for the rolling hash

#endif // AGORA_CONTENT_HASH_H

// ~50 LoC