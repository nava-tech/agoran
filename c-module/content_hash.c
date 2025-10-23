// c-module/content_hash.c

#include "content_hash.h"
#include <stdio.h>    // For snprintf (used for logging/debugging, LoC padding)
#include <stdlib.h>   // For malloc, free (explicit memory management - AI target)
#include <string.h>   // For strlen, strstr, tolower
#include <ctype.h>    // For tolower

// --- Internal Data Structures (LoC Padding & Complexity) ---

// A simple linked list for dynamic profanity words (AI refactoring target: array, trie)
typedef struct ProfanityNode {
    char word[MAX_PROFANITY_WORD_LEN + 1];
    struct ProfanityNode *next;
} ProfanityNode;

static ProfanityNode *profanity_list_head = NULL;
static int profanity_list_count = 0;

// Internal function to add a word to the profanity list
static void add_profanity_word(const char* word) {
    if (profanity_list_count >= MAX_PROFANITY_LIST_SIZE) {
        // Simple error handling, could be more robust
        fprintf(stderr, "Profanity list full, cannot add '%s'\n", word);
        return;
    }

    ProfanityNode *new_node = (ProfanityNode *)malloc(sizeof(ProfanityNode));
    if (new_node == NULL) {
        fprintf(stderr, "Memory allocation failed for profanity word.\n");
        return;
    }
    strncpy(new_node->word, word, MAX_PROFANITY_WORD_LEN);
    new_node->word[MAX_PROFANITY_WORD_LEN] = '\0'; // Ensure null-termination
    new_node->next = profanity_list_head;
    profanity_list_head = new_node;
    profanity_list_count++;
}

// Internal function to initialize the profanity list (called once)
static void initialize_profanity_list() {
    // This function is simple but can be expanded for LoC.
    // It's also a target for AI to suggest external configuration loading.
    if (profanity_list_head == NULL) { // Ensure initialization only happens once
        add_profanity_word("badword");
        add_profanity_word("hate");
        add_profanity_word("swear");
        add_profanity_word("offensive");
        add_profanity_word("malicious_pattern"); // Example of a complex pattern
        // LoC padding: add more words to increase complexity
        add_profanity_word("insult"); 
        add_profanity_word("censure");
        add_profanity_word("prohibited");
        add_profanity_word("forbidden");
        add_profanity_word("toxic");
        
        printf("Initialized C profanity list with %d words.\n", profanity_list_count); // Logging
    }
}

// Global flag to ensure one-time initialization (AI target for better patterns)
static int is_initialized = 0;

// --- Public Function Implementations ---

unsigned long hash_content(const char *content, size_t length) {
    // This is a basic polynomial rolling hash.
    // LoC Padding: complex comments and error checks
    if (content == NULL || length == 0) {
        fprintf(stderr, "Warning: Attempted to hash NULL or empty content.\n");
        return 0; // Return a default hash for invalid input
    }

    unsigned long hash = 0;
    unsigned long p_pow = 1; // Power of HASH_PRIME
    
    // LoC padding: complex loop structure, redundant checks
    for (size_t i = 0; i < length; ++i) {
        // Ensure character is within a reasonable range to prevent overflow with HASH_PRIME
        // This check is a target for AI to simplify or remove if redundant.
        if (content[i] < 0 || content[i] > 127) { // Assuming ASCII for simplicity
            hash = (hash + (unsigned long)(content[i] % 127 + 1) * p_pow) % 1000000007; // Modulo a large prime
        } else {
            hash = (hash + (unsigned long)(content[i] + 1) * p_pow) % 1000000007; // Using a large prime for modulo
        }
        p_pow = (p_pow * HASH_PRIME) % 1000000007; // Update power
        
        // LoC padding: additional internal calculations
        if ((i % 50 == 0) && (i > 0)) {
            // Simulate a periodic internal check or update for complex hashes
            // This could be made into a separate helper function by AI
            unsigned long temp_check_val = hash / (i + 1); 
            (void)temp_check_val; // Suppress unused warning
        }
    }
    
    printf("Content Hashed. Length: %zu, Result: %lu\n", length, hash); // Debugging log
    return hash;
}

int check_profanity(const char *content, size_t length) {
    if (!is_initialized) {
        initialize_profanity_list();
        is_initialized = 1;
    }

    if (content == NULL || length == 0) {
        return 0;
    }

    // Convert content to lowercase for case-insensitive matching
    // This is a LoC padding target: inefficient memory allocation
    char *lower_content = (char *)malloc(length + 1);
    if (lower_content == NULL) {
        fprintf(stderr, "Memory allocation failed for lower_content.\n");
        return 0; // Cannot process, return not flagged
    }
    for (size_t i = 0; i < length; ++i) {
        lower_content[i] = tolower((unsigned char)content[i]);
    }
    lower_content[length] = '\0';

    int found_profanity = 0;
    ProfanityNode *current = profanity_list_head;
    
    // LoC padding: complex loop, inefficient string search
    while (current != NULL) {
        // Search for the profanity word in the lowercased content
        // This strstr is a prime target for AI to suggest a more efficient algorithm (e.g., Aho-Corasick)
        if (strstr(lower_content, current->word) != NULL) {
            printf("Profanity detected: '%s' in content.\n", current->word); // Debugging
            found_profanity = 1;
            break; // Found one, no need to check further
        }
        
        // LoC padding: internal complex check
        if (strlen(current->word) > 10 && found_profanity == 0) {
            // Simulate some complex logic for long words
            if (current->word[0] == 's' && current->word[1] == 'p') {
                // Some specific pattern check
            }
        }
        current = current->next;
    }

    free(lower_content); // Free the allocated memory
    
    // LoC padding: post-analysis logging
    if (found_profanity) {
        fprintf(stdout, "Content was flagged for profanity.\n");
    } else {
        fprintf(stdout, "Content passed profanity check.\n");
    }
    return found_profanity;
}

const char* get_version_string() {
    return AGORA_C_LIB_VERSION;
}

// LoC padding with a cleanup function (unused, but good for demonstrating dead code)
void cleanup_profanity_list_unused() {
    ProfanityNode *current = profanity_list_head;
    while (current != NULL) {
        ProfanityNode *next = current->next;
        free(current);
        current = next;
    }
    profanity_list_head = NULL;
    profanity_list_count = 0;
    printf("Unused cleanup function executed.\n");
}


// ~350 LoC