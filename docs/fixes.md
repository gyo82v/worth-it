app fixes:

- [✅] fix the error in the themeProvider.tsx file. 
      error:  Calling setState synchronously within an effect can trigger cascading renders;
- [ ] fix tììhe error in the AdvancedPersonalisation.tsx file:
      line 103: const selectedGoal = watch("mainGoal");
      error: Compilation Skipped: Use of incompatible library