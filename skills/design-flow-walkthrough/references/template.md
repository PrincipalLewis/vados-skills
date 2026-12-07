
|  |  |
| --- | --- |
| Created by |  |
| Decider |  |
| Type | DESIGN DOC |
| Status | WIP |
| Created |  |
| Last edited |  |
| Last editor |  |

## Extra Resources

Links to any internal or external related resources

# Intro

Short description of the reason for this spec.
Should answer the question "why are we doing it?".
If it is a business spec, a brief description and link to the business brief would be enough

# Requirements

### Goals and non-goals

Short bullet points goals and also important are intentional drawbacks (non-goals).

*For Example:*

- *Consistency is more preferred than low latency in this feature*
- *We need to consider the x2 scalability factor since data will grow with user database grow*

### Potential Risks

Performance, security and other risks you think we could encounter.

# Model Exploration

This is optional section to provide more context for solution.
This is not a solution but a description of domain model constraints and dynamics.

Define constraints and relations in the domain model. Better to use a diagram.

Provide definitions for new domain entities.

Describe the dynamic model if it is not obvious. (e.g. open shopping list → add item →checkout)

# Solution

Describe how your solution implements the domain model. How it solves items from requirements and mitigate trade-offs.

Please avoid using real code here. Describe relations and constraints with words or diagrams.
If code really needed use pseudo-code.
Use sections below as inspiration:

### System Context Diagram

General diagrams and description of how the system will work.

### APIs

Sketch for APIs changes if any. Don't copy protobuf spec, just describe tradeoffs if any.

### **Data storage**

Highlight controversial points! Skip straightforward parts.
No need to describe the exact DB schema if it is trivial, just highlight that you are going to de-normalize some parts.
E.g use JSON in the MySQL database.

### Migration and Deploy

Describe the migration process if required.

Describe deploy order if changes are not backward compatible

### New deployments

Describe names of new services if the solution implies any

# Other options

If there were other solution ideas please describe them briefly and explain why you didn't choose it

# Analytics

Describe if your solution requires changes in analytics or new events

# Team dependencies

# Questions

Any tech or domain model related questions

| Question | Who asked | Who answered | Answer |
| --- | --- | --- | --- |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

# Feedback

Reviewers should leave feedback as comments on the tech spec itself, and use the title of their review row to summarize their feedback. The feedback should be considered or rejected by the owner of the task.

| Summary | Reviewer |
| --- | --- |
|  |  |
|  |  |
|  |  |

# Conclusion

The section should be filled when the Document Status is set to Complete. Should briefly describe what is the final decision and next steps.
